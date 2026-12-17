const defaults = [
 {id:1,name:"زيت الأركان الطبيعي",category:"زيوت طبيعية",price:89,symbol:"🌰",tag:"زيت نباتي",description:"زيت الأركان للعناية بالبشرة والشعر. أضيفي تفاصيل المصدر والمكونات وطريقة الاستخدام المؤكدة قبل النشر."},
 {id:2,name:"جل الألوفيرا",category:"العناية بالبشرة",price:65,symbol:"🌿",tag:"عناية لطيفة",description:"جل الألوفيرا للعناية بالبشرة. تحققي من قائمة المكونات ونسبة الألوفيرا قبل وصفه بأنه طبيعي 100%."},
 {id:3,name:"صابون زيت الزيتون",category:"الصابون الطبيعي",price:35,symbol:"🧼",tag:"صابون نباتي",description:"صابون بزيت الزيتون. أضيفي قائمة المكونات وطريقة التصنيع ومعلومات المنتج الدقيقة."},
 {id:4,name:"زبدة الشيا",category:"العناية بالبشرة",price:75,symbol:"🥥",tag:"ترطيب",description:"زبدة الشيا للعناية بالبشرة. يرجى تأكيد نقاء المنتج ومصدره ومكوناته قبل اعتماد الوصف."},
 {id:5,name:"زيت الخروع",category:"زيوت طبيعية",price:49,symbol:"🫒",tag:"زيت نباتي",description:"زيت الخروع للعناية بالشعر. أضيفي بلد المنشأ والمكونات وطريقة الاستخدام من المورد."},
 {id:6,name:"ماء الورد",category:"العناية بالبشرة",price:39,symbol:"🌹",tag:"ماء نباتي",description:"ماء الورد للعناية بالبشرة. تأكدي من تركيبته وخلوه من الإضافات قبل وصفه بأنه نقي أو طبيعي 100%."},
 {id:7,name:"خلطة أعشاب للشعر",category:"العناية بالشعر",price:59,symbol:"🍃",tag:"خلطة أعشاب",description:"خلطة أعشاب للعناية بالشعر. اكتبي أسماء الأعشاب ومصدرها وطريقة الاستعمال والتحذيرات المعتمدة."},
 {id:8,name:"زيت اللوز الحلو",category:"زيوت طبيعية",price:69,symbol:"🌼",tag:"زيت نباتي",description:"زيت اللوز الحلو للعناية بالبشرة والشعر. تحققي من المكونات ومصدر المنتج قبل نشر ادعاءات النقاء."}
];
let products=JSON.parse(localStorage.getItem("maryam_products")||"null")||defaults;
if(products.some(p=>["المكياج","العطور","إلكترونيات","إكسسوارات","المنزل"].includes(p.category))){products=defaults;localStorage.setItem("maryam_products",JSON.stringify(products));}
const money=n=>`${Number(n).toLocaleString("fr-MA")} د.م`;

const storeDesign=JSON.parse(localStorage.getItem("maryam_design")||"null");
if(storeDesign){const root=document.documentElement;root.style.setProperty("--bg",storeDesign.bg||"#f6f7f0");root.style.setProperty("--accent-dark",storeDesign.accent||"#496b4c");root.style.setProperty("--text",storeDesign.text||"#29372d");root.style.setProperty("--hero-bg",`linear-gradient(120deg,${storeDesign.hero||"#e3eadc"},${storeDesign.bg||"#f6f7f0"})`);root.style.setProperty("--card-bg",storeDesign.card||"#eef2e9");root.style.setProperty("--line",storeDesign.line||"#dce4d7");root.style.setProperty("--button-radius",storeDesign.radius||"4px");document.body.style.fontFamily=`"${storeDesign.font||"IBM Plex Sans Arabic"}",Arial,sans-serif`;document.querySelectorAll(".brand-mark").forEach(el=>el.textContent=storeDesign.logo||"م");}

const params=new URLSearchParams(location.search);const rawId=params.get("id");const id=Number(rawId);
const product=products.find(p=>String(p.id)===String(rawId)||Number(p.id)===id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function addToCart(p){let cart=JSON.parse(localStorage.getItem("maryam_cart")||"[]");const existing=cart.find(x=>Number(x.id)===Number(p.id));if(existing)existing.qty++;else cart.push({...p,qty:1});localStorage.setItem("maryam_cart",JSON.stringify(cart));toast("تمت إضافة المنتج إلى السلة")}
function card(p){const cover=p.images?.[0]||p.image;return `<article class="product-card"><div class="product-art">${cover?`<img class="product-photo" src="${esc(cover)}" alt="${esc(p.name)}" loading="lazy">`:`<span class="art-symbol">${esc(p.symbol||"◇")}</span>`}<span class="art-label">${esc(p.tag||"مميز")}</span></div><div class="product-info"><span class="product-category">${esc(p.category)}</span><h3>${esc(p.name)}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><div class="product-actions"><a class="details-btn" href="./product.html?id=${encodeURIComponent(p.id)}">التفاصيل</a><button class="add-btn" data-add="${esc(p.id)}" aria-label="أضف إلى السلة">+</button></div></div></div></article>`}
if(!product){document.getElementById("productDetail").innerHTML='<div class="empty">عذراً، لم نعثر على هذا المنتج. <a href="./index.html#products">العودة إلى المتجر</a></div>';}
else{
 document.title=`${product.name} | مريم للمنتوجات الطبيعية مئة بالمئة`;
 const imageValue=value=>{
  if(typeof value==="string")return value.trim();
  if(value&&typeof value==="object")return String(value.src||value.url||value.dataUrl||value.data||value.base64||"").trim();
  return "";
 };
 const rawGallery=Array.isArray(product.images)?product.images:(product.image?[product.image]:[]);
 const gallery=[...new Set(rawGallery.map(imageValue).filter(Boolean))];
 if(!gallery.length&&imageValue(product.image))gallery.push(imageValue(product.image));
 document.getElementById("productDetail").innerHTML=`<div class="detail-gallery"><button type="button" class="detail-visual" id="openImageZoom" aria-label="تكبير صورة المنتج">${gallery.length?`<img id="mainProductImage" src="${esc(gallery[0])}" alt="${esc(product.name)} — اضغط للتكبير"><span class="zoom-hint">اضغطي على الصورة للتكبير ⤢</span>`:`<span class="art-symbol">${esc(product.symbol||"◇")}</span>`}</button>${gallery.length>1?`<div class="detail-thumbnails" aria-label="صور المنتج">${gallery.map((src,i)=>`<button type="button" class="detail-thumb ${i===0?'active':''}" data-gallery-index="${i}" aria-label="عرض الصورة ${i+1}"><img src="${esc(src)}" alt=""></button>`).join("")}</div>`:""}</div><div class="detail-copy"><span class="detail-tag">${esc(product.tag||"اختيار مميز")}</span><span class="product-category">${esc(product.category)}</span><h1>${esc(product.name)}</h1><div class="detail-price">${money(product.price)}</div><p class="detail-description">${esc(product.description||"منتج مختار بعناية من مريم للمنتوجات الطبيعية مئة بالمئة. أضيفي هذا المنتج إلى روتينك اليومي واكتشفي تفاصيله عند الاستعمال. للمزيد من المعلومات حول المكونات وطريقة الاستخدام، يرجى التواصل مع المتجر.")}</p><div class="detail-buttons"><button class="detail-add" id="detailAdd">أضيفي إلى السلة</button><a class="detail-back" href="./index.html#products">متابعة التسوق</a></div></div>`;
 if(gallery.length){
  let activeImage=0,zoom=1;
  const mainImage=document.getElementById("mainProductImage");
  mainImage.addEventListener("error",()=>{
   mainImage.hidden=true;
   const visual=document.getElementById("openImageZoom");
   if(!visual.querySelector(".image-load-fallback"))visual.insertAdjacentHTML("beforeend",`<span class="image-load-fallback">${esc(product.symbol||"◇")}<small>تعذر تحميل الصورة</small></span>`);
  });
  document.querySelectorAll("[data-gallery-index]").forEach(btn=>btn.addEventListener("click",()=>{
   activeImage=Number(btn.dataset.galleryIndex);mainImage.hidden=false;mainImage.src=gallery[activeImage];
   const fallback=document.querySelector(".image-load-fallback");if(fallback)fallback.remove();
   document.querySelectorAll("[data-gallery-index]").forEach(x=>x.classList.toggle("active",x===btn));
  }));
  const lightbox=document.getElementById("imageLightbox"),zoomImage=document.getElementById("zoomedProductImage");
  const setZoom=()=>{zoomImage.style.transform=`scale(${zoom})`;document.getElementById("zoomLevel").textContent=`${Math.round(zoom*100)}%`;};
  document.getElementById("openImageZoom").addEventListener("click",()=>{if(mainImage.hidden)return;zoom=1;zoomImage.src=gallery[activeImage];setZoom();lightbox.hidden=false;document.body.classList.add("image-zoom-open");});
  document.getElementById("zoomIn").addEventListener("click",()=>{zoom=Math.min(3,zoom+0.25);setZoom();});
  document.getElementById("zoomOut").addEventListener("click",()=>{zoom=Math.max(1,zoom-0.25);setZoom();});
  const closeZoom=()=>{lightbox.hidden=true;document.body.classList.remove("image-zoom-open");};
  document.getElementById("closeImageZoom").addEventListener("click",closeZoom);
  lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeZoom();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeZoom();});
 }
 document.getElementById("detailAdd").addEventListener("click",()=>addToCart(product));
 const related=products.filter(p=>Number(p.id)!==id).sort((a,b)=>(a.category===product.category?0:1)-(b.category===product.category?0:1)).slice(0,4);
 document.getElementById("relatedProducts").innerHTML=related.map(card).join("")||'<p class="empty">لا توجد منتجات أخرى حالياً.</p>';
 document.getElementById("relatedProducts").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>Number(x.id)===Number(b.dataset.add));if(p)addToCart(p)});
}
document.getElementById("year").textContent=new Date().getFullYear();
