// Google Places API (New): real rating/count + up to 5 reviews (API limit). CDN-cached 24h.
module.exports = async (req, res) => {
  const key = process.env.GOOGLE_PLACES_API_KEY, id = process.env.GOOGLE_PLACE_ID;
  res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=604800');
  if (!key || !id) return res.status(200).json({ configured: false });
  const lang = req.query.lang === 'fr' ? 'fr' : 'en';
  const reviewUrl = `https://search.google.com/local/writereview?placeid=${encodeURIComponent(id)}`;
  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}?languageCode=${lang}`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews' }
    });
    if (!r.ok) return res.status(200).json({ configured: true, error: true, reviewUrl });
    const d = await r.json();
    res.status(200).json({
      configured: true, rating: d.rating ?? null, count: d.userRatingCount ?? 0, mapsUri: d.googleMapsUri || null, reviewUrl,
      reviews: (d.reviews || []).map(v => ({ author: v.authorAttribution?.displayName || '', rating: v.rating, when: v.relativePublishTimeDescription || '', text: v.originalText?.text || v.text?.text || '' }))
    });
  } catch { res.status(200).json({ configured: true, error: true, reviewUrl }); }
};
