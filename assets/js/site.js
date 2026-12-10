(function(){
 const langButtons=()=>document.querySelectorAll('[data-lang]');
 const valid=['en','fr','zh'];
 const urlLang=new URLSearchParams(location.search).get('lang');
 let lang=valid.includes(urlLang)?urlLang:(localStorage.getItem('juiceLang')||'en'); if(!valid.includes(lang))lang='en';
 function t(key){return (window.I18N[lang]||window.I18N.en)[key]||window.I18N.en[key]||key}
 function apply(){
  document.documentElement.lang=lang==='zh'?'zh-CN':lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const v=t(el.dataset.i18n); if(v!==undefined) el.textContent=v});
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{const v=t(el.dataset.i18nHtml); if(v!==undefined) el.innerHTML=v});
  langButtons().forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  document.querySelectorAll('[data-content-lang]').forEach(el=>{el.hidden=el.dataset.contentLang!==lang});
  syncReportFrame();
  renderProducts();
  renderHomeLineup();
 }

 function syncReportFrame(){
  const frame=document.querySelector('[data-report-frame]'); if(!frame)return;
  const src=frame.dataset['src'+lang.charAt(0).toUpperCase()+lang.slice(1)]||frame.dataset.srcEn;
  const open=document.querySelector('[data-report-open]'); if(open)open.href=src;
  if(frame.getAttribute('src')!==src)frame.setAttribute('src',src);
  const resize=()=>{try{const d=frame.contentDocument; if(d){const h=Math.max(d.body?.scrollHeight||0,d.documentElement?.scrollHeight||0); if(h>500)frame.style.height=(h+24)+'px';}}catch(e){}};
  frame.onload=()=>{resize();setTimeout(resize,250);setTimeout(resize,900)};
  setTimeout(resize,50);
 }
 window.siteLang=()=>lang; window.siteT=t;
 langButtons().forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;localStorage.setItem('juiceLang',lang);apply()}));
 const menu=document.querySelector('.menu-btn'), links=document.querySelector('.nav-links'); if(menu&&links)menu.addEventListener('click',()=>links.classList.toggle('open'));
 document.querySelectorAll('.nav-links a').forEach(a=>{if(location.pathname.endsWith(a.getAttribute('href'))||(location.pathname.endsWith('/')&&a.getAttribute('href')==='index.html'))a.classList.add('active')});
 let filter='all';
 function productName(p){return p[lang]||p.en}
 function renderHomeLineup(){
  const grid=document.querySelector('#homeLineupGrid'); if(!grid||!window.PRODUCTS)return;
  grid.innerHTML='';
  PRODUCTS.forEach(p=>{
   const item=document.createElement('div'); item.className='home-lineup-item';
   item.innerHTML=`<div class="home-lineup-img"><img loading="lazy" src="assets/images/products/${p.img}" alt="${productName(p)}"></div><div class="home-lineup-name">${productName(p)}</div>`;
   grid.appendChild(item);
  });
 }
 function renderProducts(){
  const grid=document.querySelector('#productGrid'); if(!grid||!window.PRODUCTS)return;
  grid.innerHTML='';
  PRODUCTS.filter(p=>filter==='all'||p.series===filter).forEach(p=>{
   const card=document.createElement('article');card.className='product-card';card.tabIndex=0;
   card.innerHTML=`<span class="series-tag">${t('series_'+p.series)}</span><div class="img-wrap"><img loading="lazy" src="assets/images/products/${p.img}" alt="${productName(p)}"></div><h3>${productName(p)}</h3><div class="meta">Tradition · 750 ml · ${t('modal_origin_v')}</div>`;
   card.addEventListener('click',()=>openProduct(p)); card.addEventListener('keydown',e=>{if(e.key==='Enter')openProduct(p)});grid.appendChild(card);
  });
 }
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderProducts()}));
 function openProduct(p){const m=document.querySelector('#productModal');if(!m)return; m.querySelector('[data-product-img]').src='assets/images/products/'+p.img;m.querySelector('[data-product-name]').textContent=productName(p);m.querySelector('[data-product-series]').textContent=t('series_'+p.series);m.classList.add('open');document.body.style.overflow='hidden'}
 function closeModal(){const m=document.querySelector('#productModal');if(m){m.classList.remove('open');document.body.style.overflow=''}}
 document.querySelectorAll('[data-close-modal]').forEach(b=>b.addEventListener('click',closeModal));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
 apply();
})();
