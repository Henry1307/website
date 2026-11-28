(()=>{
const I=JSON.parse(document.getElementById('i18n').textContent),lang=document.documentElement.lang;
const nav=document.querySelector('.nav'),on=()=>nav.classList.toggle('solid',scrollY>40);on();addEventListener('scroll',on,{passive:true});
const burger=document.querySelector('.burger');
const setMenu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
burger.onclick=()=>setMenu(!nav.classList.contains('open'));
document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const els=document.querySelectorAll('[data-io]');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add('in'));
/* reviews */
const R=document.getElementById('reviews');
if(R){fetch('/api/reviews?lang='+lang).then(r=>r.json()).then(d=>{
 const sc=R.querySelector('.score'),box=R.querySelector('.rbox'),btns=R.querySelector('.rbtns');
 const stars=n=>'★'.repeat(Math.round(n))+'☆'.repeat(5-Math.round(n));
 if(d.rating!=null&&d.count>0){const [s,p]=I.count.split('|');sc.querySelector('big').textContent=d.rating.toFixed(1)+' / 5.0';sc.querySelector('.stars').textContent=stars(d.rating);sc.querySelector('em').textContent='('+d.count+' '+(d.count===1?s:p)+')';sc.hidden=false}
 const a=btns.querySelectorAll('a');if(d.mapsUri){a[0].href=d.mapsUri;a[0].hidden=false}if(d.reviewUrl){a[1].href=d.reviewUrl;a[1].hidden=false}
 const rv=(d.reviews||[]).filter(v=>v.text);
 const body=box.querySelector('.body');
 if(!rv.length){body.innerHTML='<p style="color:#5d6577"></p>';body.firstChild.textContent=I.none;box.querySelector('.rnav').hidden=true;return}
 let i=0,dots=box.querySelector('.dots');
 const show=()=>{const v=rv[i];body.innerHTML='<div class="rev"><div class="who"><span class="av"></span><div><b></b></div></div><div><span class="stars"></span><small></small></div><p></p></div>';
  const q=s=>body.querySelector(s);q('.av').textContent=(v.author||'?')[0].toUpperCase();q('b').textContent=v.author;q('.stars').textContent=stars(v.rating);q('small').textContent=v.when;q('p').textContent=v.text;
  dots.innerHTML=rv.map((_,k)=>'<i class="'+(k===i?'on':'')+'"></i>').join('')};
 box.querySelector('.rnav').hidden=rv.length<2;box.querySelector('.prev').onclick=()=>{i=(i-1+rv.length)%rv.length;show()};box.querySelector('.next').onclick=()=>{i=(i+1)%rv.length;show()};show()
}).catch(()=>{})}
/* form */
const f=document.getElementById('cf');
if(f){const st=f.querySelector('.status'),btn=f.querySelector('button');
 const rules={name:v=>v.trim().length>=2,email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),phone:v=>!v||/^[+()\d\s.\-x]{7,25}$/.test(v.trim()),message:v=>v.trim().length>=5};
 const chk=n=>{const el=f.elements[n],ok=rules[n](el.value),w=el.closest('.f');w.classList.toggle('bad',!ok);el.setAttribute('aria-invalid',!ok);return ok};
 Object.keys(rules).forEach(n=>f.elements[n].addEventListener('blur',()=>chk(n)));
 f.addEventListener('submit',async e=>{e.preventDefault();st.className='status';st.textContent='';
  if(!Object.keys(rules).map(chk).every(Boolean)){f.querySelector('.bad input,.bad textarea')?.focus();return}
  btn.disabled=true;f.classList.add('loading');btn.querySelector('.t').textContent=I.sending;
  try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
   const d=await r.json().catch(()=>({}));
   if(r.ok&&d.ok){st.className='status ok';st.textContent=I.ok;f.reset();if(window.gtag)gtag('event','generate_lead')}
   else{st.className='status no';st.textContent=r.status===429?I.rate:I.err}
  }catch{st.className='status no';st.textContent=I.err}
  btn.disabled=false;f.classList.remove('loading');btn.querySelector('.t').textContent=I.send});}
})();
