(function(){
 const langs=["en","fr","zh"];
 let lang=localStorage.getItem("juiceLang")||"en"; if(!langs.includes(lang)) lang="en";
 const t=k=>(window.I18N[lang]||window.I18N.en)[k]||window.I18N.en[k]||k;
 function apply(){
  document.documentElement.lang=lang==="zh"?"zh-CN":lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("active",b.dataset.lang===lang));
  renderProducts();
 }
 document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;localStorage.setItem("juiceLang",lang);apply()}));
 const menu=document.querySelector(".menu-btn"),nav=document.querySelector(".nav-links"); if(menu&&nav)menu.addEventListener("click",()=>nav.classList.toggle("open"));
 document.querySelectorAll(".nav-links a").forEach(a=>{const href=a.getAttribute("href"); if(location.pathname.endsWith(href)||(location.pathname.endsWith("/")&&href==="index.html"))a.classList.add("active")});
 let filter="all";
 document.querySelectorAll("[data-filter]").forEach(btn=>btn.addEventListener("click",()=>{filter=btn.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x===btn));renderProducts()}));
 function renderProducts(){
  const grid=document.getElementById("productGrid"); if(!grid||!window.PRODUCTS)return;
  grid.innerHTML="";
  PRODUCTS.filter(p=>filter==="all"||p.series===filter).forEach(p=>{
   const name=p[lang]||p.en;
   const series=p.series==="apple"?(lang==="fr"?"Série pomme":lang==="zh"?"苹果系列":"Apple series"):p.series==="lemon"?(lang==="fr"?"Série limonade":lang==="zh"?"柠檬水系列":"Lemonade series"):(lang==="fr"?"Série sans alcool":lang==="zh"?"无酒精系列":"Alcohol-free series");
   const card=document.createElement("article"); card.className="product-card";
   card.innerHTML='<span class="series-tag">'+series+'</span><div class="product-bottle" style="background:'+p.color+'"></div><h3>'+name+'</h3><div class="meta">Tradition · 750 ml · Canada</div>';
   grid.appendChild(card);
  });
 }
 apply();
})();