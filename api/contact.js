const hits = new Map(); // best-effort per-instance limiter
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method' });
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 600000);
  if (list.length >= 5) return res.status(429).json({ ok: false, error: 'rate' });
  hits.set(ip, [...list, now]);
  let b = {};
  try { b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}); } catch {}
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: silently drop bots
  const name = String(b.name || '').trim(), email = String(b.email || '').trim();
  const phone = String(b.phone || '').trim(), message = String(b.message || '').trim();
  if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 ||
      phone.length > 40 || message.length < 5 || message.length > 5000)
    return res.status(400).json({ ok: false, error: 'invalid' });
  if (!process.env.RESEND_API_KEY) return res.status(503).json({ ok: false, error: 'config' });
  const when = new Date().toLocaleString('en-CA', { timeZone: 'America/Toronto', dateStyle: 'full', timeStyle: 'short' });
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM, to: [process.env.CONTACT_TO || 'info@trustipm.com'], reply_to: email,
        subject: `New website inquiry from ${name.replace(/[\r\n]/g, ' ')}`,
        html: `<p><b>Name:</b> ${esc(name)}</p><p><b>Email:</b> ${esc(email)}</p><p><b>Phone:</b> ${esc(phone || '—')}</p><p><b>Submitted:</b> ${esc(when)} (Eastern)</p><p><b>Message:</b></p><p>${esc(message).replace(/\n/g, '<br>')}</p>`
      })
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: 'send' });
    return res.status(200).json({ ok: true });
  } catch { return res.status(502).json({ ok: false, error: 'send' }); }
};
