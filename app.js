import './firebase.js';
const defaultProducts = [
 {id:1,name:"زيت الأركان الطبيعي",category:"زيوت طبيعية",price:89,symbol:"🌰",tag:"زيت نباتي",description:"زيت الأركان للعناية بالبشرة والشعر. أضيفي تفاصيل المصدر والمكونات وطريقة الاستخدام المؤكدة قبل النشر."},
 {id:2,name:"جل الألوفيرا",category:"العناية بالبشرة",price:65,symbol:"🌿",tag:"عناية لطيفة",description:"جل الألوفيرا للعناية بالبشرة. تحققي من قائمة المكونات ونسبة الألوفيرا قبل وصفه بأنه طبيعي 100%."},
 {id:3,name:"صابون زيت الزيتون",category:"الصابون الطبيعي",price:35,symbol:"🧼",tag:"صابون نباتي",description:"صابون بزيت الزيتون. أضيفي قائمة المكونات وطريقة التصنيع ومعلومات المنتج الدقيقة."},
 {id:4,name:"زبدة الشيا",category:"العناية بالبشرة",price:75,symbol:"🥥",tag:"ترطيب",description:"زبدة الشيا للعناية بالبشرة. يرجى تأكيد نقاء المنتج ومصدره ومكوناته قبل اعتماد الوصف."},
 {id:5,name:"زيت الخروع",category:"زيوت طبيعية",price:49,symbol:"🫒",tag:"زيت نباتي",description:"زيت الخروع للعناية بالشعر. أضيفي بلد المنشأ والمكونات وطريقة الاستخدام من المورد."},
 {id:6,name:"ماء الورد",category:"العناية بالبشرة",price:39,symbol:"🌹",tag:"ماء نباتي",description:"ماء الورد للعناية بالبشرة. تأكدي من تركيبته وخلوه من الإضافات قبل وصفه بأنه نقي أو طبيعي 100%."},
 {id:7,name:"خلطة أعشاب للشعر",category:"العناية بالشعر",price:59,symbol:"🍃",tag:"خلطة أعشاب",description:"خلطة أعشاب للعناية بالشعر. اكتبي أسماء الأعشاب ومصدرها وطريقة الاستعمال والتحذيرات المعتمدة."},
 {id:8,name:"زيت اللوز الحلو",category:"زيوت طبيعية",price:69,symbol:"🌼",tag:"زيت نباتي",description:"زيت اللوز الحلو للعناية بالبشرة والشعر. تحققي من المكونات ومصدر المنتج قبل نشر ادعاءات النقاء."}
];
let products = JSON.parse(localStorage.getItem("maryam_products") || "null") || defaultProducts;
if (products.some(p => ["المكياج","العطور","إلكترونيات","إكسسوارات","المنزل"].includes(p.category))) {
 products = defaultProducts;
 localStorage.setItem("maryam_products", JSON.stringify(products));
}
let cart = JSON.parse(localStorage.getItem("maryam_cart") || "[]");
let category = "الكل";
const $ = id => document.getElementById(id);
const defaultStoreSettings={
 categories:["العناية بالبشرة","زيوت طبيعية","الصابون الطبيعي","العناية بالشعر"],
 types:["شامبو","زيت","صابون","كريم","ماسك","جل","ماء نباتي","خلطة أعشاب","بلسم","مقشر","أخرى"],
 priceRanges:[{label:"اقتصادي",min:0,max:50},{label:"متوسط",min:51,max:150},{label:"مميز",min:151,max:null}],
 deliveryZones:[{id:"inside",label:"داخل المدينة",fee:20},{id:"outside",label:"خارج المدينة",fee:35}],
 whatsapp:"212710062850"
};
let storeSettings={...defaultStoreSettings,...JSON.parse(localStorage.getItem("maryam_settings")||"{}")};

const savedDesign=JSON.parse(localStorage.getItem("maryam_design")||"null");
if(savedDesign){
 const root=document.documentElement;
 root.style.setProperty("--bg",savedDesign.bg||"#f6f7f0");root.style.setProperty("--accent-dark",savedDesign.accent||"#496b4c");root.style.setProperty("--text",savedDesign.text||"#29372d");root.style.setProperty("--hero-bg",`linear-gradient(120deg,${savedDesign.hero||"#e3eadc"},${savedDesign.bg||"#f6f7f0"})`);root.style.setProperty("--card-bg",savedDesign.card||"#eef2e9");root.style.setProperty("--line",savedDesign.line||"#dce4d7");root.style.setProperty("--button-radius",savedDesign.radius||"4px");
 document.body.style.fontFamily=`"${savedDesign.font||"IBM Plex Sans Arabic"}",Arial,sans-serif`;
 document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll(".brand-mark,.banner-stamp").forEach(el=>{if(el.classList.contains("brand-mark"))el.textContent=savedDesign.logo||"م"});
  if($("searchToggle"))$("searchToggle").textContent=savedDesign.searchIcon||"⌕";if($("menuToggle"))$("menuToggle").textContent=savedDesign.menuIcon||"☰";
  const cart=$("cartToggle");if(cart){const count=$("cartCount");cart.textContent=(savedDesign.cartIcon||"🛍️")+" السلة ";if(count)cart.appendChild(count)}
 });
}

function productType(p){
 const known=p.type||""; if(known) return known;
 const n=String(p.name||"").toLowerCase();
 if(n.includes("شامبو")) return "شامبو";
 if(n.includes("صابون")) return "صابون";
 if(n.includes("زيت")) return "زيت";
 if(n.includes("كريم")||n.includes("زبدة")) return "كريم";
 if(n.includes("ماسك")||n.includes("قناع")) return "ماسك";
 if(n.includes("جل")) return "جل";
 if(n.includes("ماء")) return "ماء نباتي";
 if(n.includes("أعشاب")||n.includes("اعشاب")) return "خلطة أعشاب";
 return "أخرى";
}
const money = n => `${n.toLocaleString("fr-MA")} د.م`;
function saveCart(){localStorage.setItem("maryam_cart",JSON.stringify(cart));renderCart()}
function renderStoreControls(){
 $("filters").innerHTML=[`<button class="filter active" data-category="الكل">كل الفئات</button>`,...storeSettings.categories.map(c=>`<button class="filter" data-category="${escapeAttr(c)}">${escapeHtml(c)}</button>`)].join("");
 $("categoryFilter").innerHTML=`<option value="الكل">جميع الفئات</option>`+storeSettings.categories.map(c=>`<option>${escapeHtml(c)}</option>`).join("");
 $("typeFilter").innerHTML=`<option value="الكل">جميع الأنواع</option>`+storeSettings.types.map(t=>`<option>${escapeHtml(t)}</option>`).join("");
 $("priceRangeFilter").innerHTML=`<option value="الكل">كل الأسعار</option>`+storeSettings.priceRanges.map((r,i)=>`<option value="${i}">${escapeHtml(r.label)} (${r.min}–${r.max===null?"∞":r.max} د.م)</option>`).join("");
 $("deliveryZone").innerHTML=`<option value="">اختر منطقة التوصيل</option>`+storeSettings.deliveryZones.map(z=>`<option value="${escapeAttr(z.id)}">${escapeHtml(z.label)} — ${money(z.fee)}</option>`).join("");
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function escapeAttr(v){return escapeHtml(v).replace(/`/g,"&#96;")}
function deliveryFor(id){return storeSettings.deliveryZones.find(z=>z.id===id)}
function renderProducts(){
 const q=$("searchInput").value.trim().toLowerCase();
 const type=$("typeFilter")?.value||"الكل";
 const selectedCategory=$("categoryFilter")?.value||"الكل";
 const min=$("minPrice")?.value===""?0:Number($("minPrice").value);
 const max=$("maxPrice")?.value===""?Infinity:Number($("maxPrice").value);
 const selectedRange=$("priceRangeFilter")?.value||"الكل";
 const range=selectedRange==="الكل"?null:storeSettings.priceRanges[Number(selectedRange)];
 const shown=products.filter(p=>{
  const matchesQuick=category==="الكل"||p.category===category;
  const matchesCategory=selectedCategory==="الكل"||p.category===selectedCategory;
  const matchesType=type==="الكل"||productType(p)===type;
  const matchesPrice=Number(p.price)>=min&&Number(p.price)<=max&&(!range||(Number(p.price)>=range.min&&(range.max===null||Number(p.price)<=range.max)));
  const matchesSearch=(`${p.name} ${p.category} ${productType(p)} ${p.description||""}`).toLowerCase().includes(q);
  return matchesQuick&&matchesCategory&&matchesType&&matchesPrice&&matchesSearch;
 });
 $("filterResults").textContent=`عرض ${shown.length} من أصل ${products.length} منتج`;
 $("productGrid").innerHTML=shown.length?shown.map(p=>`<article class="product-card"><div class="product-art">${(p.images?.[0]||p.image)?`<img class="product-photo" src="${p.images?.[0]||p.image}" alt="${p.name}" loading="lazy">`:`<span class="art-symbol">${p.symbol}</span>`}<span class="art-label">${p.tag}</span></div><div class="product-info"><span class="product-category">${p.category} · ${productType(p)}</span><h3>${p.name}</h3>${p.description?`<p class="product-description">${p.description}</p>`:""}<div class="product-bottom"><span class="price">${money(p.price)}</span><div class="product-actions"><a class="details-btn" href="./product.html?id=${encodeURIComponent(p.id)}">التفاصيل</a><button class="add-btn" data-add="${p.id}" aria-label="أضف ${p.name} إلى السلة">+</button></div></div></div></article>`).join(""):`<p class="empty">لم يتم العثور على منتجات مطابقة. جرّبي تغيير نوع المنتج أو الفئة أو نطاق السعر.</p>`;
}
function renderCart(){
 const count=cart.reduce((s,i)=>s+i.qty,0),total=cart.reduce((s,i)=>s+i.price*i.qty,0);
 $("cartCount").textContent=count;$("cartTotal").textContent=money(total);
 const zone=$("deliveryZone")?.value||"";const selectedDelivery=deliveryFor(zone);const fee=selectedDelivery?Number(selectedDelivery.fee):0;
 if($("checkoutSubtotal"))$("checkoutSubtotal").textContent=money(total);
 if($("deliveryFee"))$("deliveryFee").textContent=zone?money(fee):"اختر المنطقة";
 $("checkoutTotal").textContent=money(total+fee);
 $("cartItems").innerHTML=cart.length?cart.map(i=>`<div class="cart-row"><div><h4>${i.name}</h4><small>${money(i.price*i.qty)}</small><br><button class="remove-item" data-remove="${i.id}">حذف</button></div><div class="qty-controls"><button data-dec="${i.id}">−</button><b>${i.qty}</b><button data-inc="${i.id}">+</button></div></div>`).join(""):`<p class="empty">سلتك فارغة حالياً.</p>`;
 $("checkoutBtn").disabled=!cart.length;$("checkoutBtn").style.opacity=cart.length?1:.45;
}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function openCart(){$("cartDrawer").classList.add("open");$("overlay").classList.add("show")}
function closePanels(){$("cartDrawer").classList.remove("open");$("checkoutModal").classList.remove("open");$("overlay").classList.remove("show")}
$("productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const old=cart.find(x=>x.id===p.id);old?old.qty++:cart.push({...p,qty:1});saveCart();toast("تمت إضافة المنتج إلى السلة")});
$("cartItems").addEventListener("click",e=>{const id=Number((e.target.dataset.inc||e.target.dataset.dec||e.target.dataset.remove));if(!id)return;const item=cart.find(x=>x.id===id);if(e.target.dataset.inc)item.qty++;else if(e.target.dataset.dec)item.qty--;else item.qty=0;cart=cart.filter(x=>x.qty>0);saveCart()});
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
$("searchInput").addEventListener("input",renderProducts);
["typeFilter","categoryFilter","priceRangeFilter","minPrice","maxPrice"].forEach(id=>$(id).addEventListener("input",renderProducts));
$("clearFilters").addEventListener("click",()=>{
 $("searchInput").value="";$("typeFilter").value="الكل";$("categoryFilter").value="الكل";$("priceRangeFilter").value="الكل";$("minPrice").value="";$("maxPrice").value="";category="الكل";
 document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.category==="الكل"));renderProducts();
});
$("searchToggle").addEventListener("click",()=>{$("searchInput").focus();$("searchBox").scrollIntoView({behavior:"smooth",block:"center"})});
$("cartToggle").addEventListener("click",openCart);$("cartClose").addEventListener("click",closePanels);$("overlay").addEventListener("click",closePanels);
$("checkoutBtn").addEventListener("click",()=>{if(!cart.length)return;$("checkoutModal").classList.add("open");$("cartDrawer").classList.remove("open");$("overlay").classList.add("show")});
$("checkoutClose").addEventListener("click",closePanels);
$("deliveryZone").addEventListener("change",renderCart);
$("menuToggle").addEventListener("click",()=>$("desktopNav").classList.toggle("open"));
$("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();$("formError").textContent="";
 if(!cart.length){$("formError").textContent="السلة فارغة.";return}
 const data=Object.fromEntries(new FormData(e.target).entries());
 if(!/^(\+212|0)[5-7][0-9]{8}$/.test(data.phone.replace(/\s/g,""))){$("formError").textContent="يرجى إدخال رقم هاتف مغربي صحيح.";return}
 const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const selectedDelivery=deliveryFor(data.deliveryZone);
 if(!selectedDelivery){$("formError").textContent="يرجى اختيار منطقة التوصيل.";return}
 const deliveryFee=Number(selectedDelivery.fee);
 const order={number:"MRY-"+Date.now().toString().slice(-8),date:new Date().toISOString(),customer:{...data,deliveryZoneLabel:selectedDelivery.label},items:cart.map(({id,name,price,qty})=>({id,name,price,qty})),subtotal,deliveryFee,total:subtotal+deliveryFee,payment:"الدفع عند الاستلام"};
 const lines=[
  "طلب جديد من مريم للمنتوجات الطبيعية مئة بالمئة",
  "رقم الطلب: "+order.number,
  "الاسم: "+data.name,
  "هاتف الزبون: "+data.phone,
  "المدينة: "+data.city,
  "العنوان: "+data.address,
  "منطقة التوصيل: "+selectedDelivery.label,
  data.notes?"ملاحظات: "+data.notes:"",
  "المنتجات:",
  ...order.items.map(i=>`- ${i.name} × ${i.qty} = ${money(i.price*i.qty)}`),
  "مجموع المنتجات: "+money(order.subtotal),
  "مصاريف التوصيل: "+money(order.deliveryFee),
  "الإجمالي مع التوصيل: "+money(order.total),
  "طريقة الدفع: الدفع عند الاستلام"
 ].filter(Boolean);
 const whatsappUrl="https://wa.me/"+(storeSettings.whatsapp||"212710062850")+"?text="+encodeURIComponent(lines.join("\n"));
 const whatsappLink=document.createElement("a");whatsappLink.href=whatsappUrl;whatsappLink.target="_blank";whatsappLink.rel="noopener noreferrer";document.body.appendChild(whatsappLink);whatsappLink.click();whatsappLink.remove();
 const orders=JSON.parse(localStorage.getItem("maryam_orders")||"[]");orders.push(order);localStorage.setItem("maryam_orders",JSON.stringify(orders));
 cart=[];saveCart();e.target.reset();closePanels();toast("تم تجهيز الطلب. أرسل الرسالة من WhatsApp لإتمامه.");
});
$("year").textContent=new Date().getFullYear();
renderStoreControls();
renderProducts();renderCart();
