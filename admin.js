const $=id=>document.getElementById(id);
const money=n=>`${Number(n||0).toLocaleString("fr-MA")} د.م`;
const read=(key,fallback=[])=>JSON.parse(localStorage.getItem(key)||"null")||fallback;
let products=read("maryam_products",[
 {id:1,name:"زيت الأركان الطبيعي",category:"زيوت طبيعية",price:89,symbol:"🌰",tag:"زيت نباتي",description:"زيت الأركان للعناية بالبشرة والشعر. أضيفي تفاصيل المصدر والمكونات وطريقة الاستخدام المؤكدة قبل النشر."},
 {id:2,name:"جل الألوفيرا",category:"العناية بالبشرة",price:65,symbol:"🌿",tag:"عناية لطيفة",description:"جل الألوفيرا للعناية بالبشرة. تحققي من قائمة المكونات ونسبة الألوفيرا قبل وصفه بأنه طبيعي 100%."},
 {id:3,name:"صابون زيت الزيتون",category:"الصابون الطبيعي",price:35,symbol:"🧼",tag:"صابون نباتي",description:"صابون بزيت الزيتون. أضيفي قائمة المكونات وطريقة التصنيع ومعلومات المنتج الدقيقة."},
 {id:4,name:"زبدة الشيا",category:"العناية بالبشرة",price:75,symbol:"🥥",tag:"ترطيب",description:"زبدة الشيا للعناية بالبشرة. يرجى تأكيد نقاء المنتج ومصدره ومكوناته قبل اعتماد الوصف."},
 {id:5,name:"زيت الخروع",category:"زيوت طبيعية",price:49,symbol:"🫒",tag:"زيت نباتي",description:"زيت الخروع للعناية بالشعر. أضيفي بلد المنشأ والمكونات وطريقة الاستخدام من المورد."},
 {id:6,name:"ماء الورد",category:"العناية بالبشرة",price:39,symbol:"🌹",tag:"ماء نباتي",description:"ماء الورد للعناية بالبشرة. تأكدي من تركيبته وخلوه من الإضافات قبل وصفه بأنه نقي أو طبيعي 100%."},
 {id:7,name:"خلطة أعشاب للشعر",category:"العناية بالشعر",price:59,symbol:"🍃",tag:"خلطة أعشاب",description:"خلطة أعشاب للعناية بالشعر. اكتبي أسماء الأعشاب ومصدرها وطريقة الاستعمال والتحذيرات المعتمدة."},
 {id:8,name:"زيت اللوز الحلو",category:"زيوت طبيعية",price:69,symbol:"🌼",tag:"زيت نباتي",description:"زيت اللوز الحلو للعناية بالبشرة والشعر. تحققي من المكونات ومصدر المنتج قبل نشر ادعاءات النقاء."}
 ]);
if(products.some(p=>["المكياج","العطور","إلكترونيات","إكسسوارات","المنزل"].includes(p.category))){products=[
 {id:1,name:"زيت الأركان الطبيعي",category:"زيوت طبيعية",price:89,symbol:"🌰",tag:"زيت نباتي",description:"زيت الأركان للعناية بالبشرة والشعر. أضيفي تفاصيل المصدر والمكونات وطريقة الاستخدام المؤكدة قبل النشر."},
 {id:2,name:"جل الألوفيرا",category:"العناية بالبشرة",price:65,symbol:"🌿",tag:"عناية لطيفة",description:"جل الألوفيرا للعناية بالبشرة. تحققي من قائمة المكونات ونسبة الألوفيرا قبل وصفه بأنه طبيعي 100%."},
 {id:3,name:"صابون زيت الزيتون",category:"الصابون الطبيعي",price:35,symbol:"🧼",tag:"صابون نباتي",description:"صابون بزيت الزيتون. أضيفي قائمة المكونات وطريقة التصنيع ومعلومات المنتج الدقيقة."},
 {id:4,name:"زبدة الشيا",category:"العناية بالبشرة",price:75,symbol:"🥥",tag:"ترطيب",description:"زبدة الشيا للعناية بالبشرة. يرجى تأكيد نقاء المنتج ومصدره ومكوناته قبل اعتماد الوصف."},
 {id:5,name:"زيت الخروع",category:"زيوت طبيعية",price:49,symbol:"🫒",tag:"زيت نباتي",description:"زيت الخروع للعناية بالشعر. أضيفي بلد المنشأ والمكونات وطريقة الاستخدام من المورد."},
 {id:6,name:"ماء الورد",category:"العناية بالبشرة",price:39,symbol:"🌹",tag:"ماء نباتي",description:"ماء الورد للعناية بالبشرة. تأكدي من تركيبته وخلوه من الإضافات قبل وصفه بأنه نقي أو طبيعي 100%."},
 {id:7,name:"خلطة أعشاب للشعر",category:"العناية بالشعر",price:59,symbol:"🍃",tag:"خلطة أعشاب",description:"خلطة أعشاب للعناية بالشعر. اكتبي أسماء الأعشاب ومصدرها وطريقة الاستعمال والتحذيرات المعتمدة."},
 {id:8,name:"زيت اللوز الحلو",category:"زيوت طبيعية",price:69,symbol:"🌼",tag:"زيت نباتي",description:"زيت اللوز الحلو للعناية بالبشرة والشعر. تحققي من المكونات ومصدر المنتج قبل نشر ادعاءات النقاء."}
 ];localStorage.setItem("maryam_products",JSON.stringify(products));}
let orders=read("maryam_orders",[]);
let selectedProductImages=[];
const defaultSettings={
 categories:["العناية بالبشرة","زيوت طبيعية","الصابون الطبيعي","العناية بالشعر"],
 types:["شامبو","زيت","صابون","كريم","ماسك","جل","ماء نباتي","خلطة أعشاب","بلسم","مقشر","أخرى"],
 priceRanges:[{label:"اقتصادي",min:0,max:50},{label:"متوسط",min:51,max:150},{label:"مميز",min:151,max:null}],
 deliveryZones:[{id:"inside",label:"داخل المدينة",fee:20},{id:"outside",label:"خارج المدينة",fee:35}],
 whatsapp:"212710062850"
};
let storeSettings={...defaultSettings,...read("maryam_settings",{})};

const defaultDesign={bg:'#f6f7f0',accent:'#496b4c',text:'#29372d',hero:'#e3eadc',card:'#eef2e9',line:'#dce4d7',searchIcon:'⌕',cartIcon:'🛍️',menuIcon:'☰',logo:'م',radius:'4px',font:'IBM Plex Sans Arabic'};
const designFields={bg:'designBg',accent:'designAccent',text:'designText',hero:'designHero',card:'designCard',line:'designLine',searchIcon:'designSearchIcon',cartIcon:'designCartIcon',menuIcon:'designMenuIcon',logo:'designLogo',radius:'designRadius',font:'designFont'};
function getDesignFromForm(){return Object.fromEntries(Object.entries(designFields).map(([key,id])=>[key,$(id).value.trim()||defaultDesign[key]]))}
function fillDesignForm(design){Object.entries(designFields).forEach(([key,id])=>$(id).value=design[key]??defaultDesign[key]);updateDesignPreview()}
function updateDesignPreview(){
 const d=getDesignFromForm(),root=$('storeMiniPreview');
 root.style.setProperty('--mini-bg',d.bg);root.style.setProperty('--mini-accent',d.accent);root.style.setProperty('--mini-text',d.text);root.style.setProperty('--mini-hero',d.hero);root.style.setProperty('--mini-card',d.card);root.style.setProperty('--mini-line',d.line);root.style.setProperty('--mini-radius',d.radius);root.style.setProperty('--mini-font',d.font);
 $('previewLogo').textContent=d.logo;$('previewSearch').textContent=d.searchIcon;$('previewCart').textContent=d.cartIcon;$('previewMenu').textContent=d.menuIcon;
}
function applyStoreDesign(design){
 const root=document.documentElement,body=document.body;
 root.style.setProperty('--bg',design.bg);root.style.setProperty('--accent-dark',design.accent);root.style.setProperty('--text',design.text);root.style.setProperty('--hero-bg',`linear-gradient(120deg,${design.hero},${design.bg})`);root.style.setProperty('--card-bg',design.card);root.style.setProperty('--line',design.line);root.style.setProperty('--button-radius',design.radius);
 body.style.fontFamily=`"${design.font}",Arial,sans-serif`;
 document.querySelectorAll('.brand-mark,.banner-stamp').forEach(el=>{if(el.classList.contains('brand-mark'))el.textContent=design.logo;});
 const search=$('searchToggle'),menu=$('menuToggle'),cart=$('cartToggle');if(search)search.textContent=design.searchIcon;if(menu)menu.textContent=design.menuIcon;
 if(cart){const count=cart.querySelector('#cartCount');cart.textContent=design.cartIcon+' السلة ';if(count)cart.appendChild(count)}
}
function initDesignCustomizer(){
 let saved={...defaultDesign,...read('maryam_design',{})};fillDesignForm(saved);
 Object.values(designFields).forEach(id=>$(id).addEventListener('input',updateDesignPreview));
 $('designForm').addEventListener('submit',e=>{e.preventDefault();const d=getDesignFromForm();try{localStorage.setItem('maryam_design',JSON.stringify(d));applyStoreDesign(d);$('designStatus').textContent='تم حفظ التصميم وتطبيقه على واجهة المتجر بنجاح.';toast('تم نشر التصميم الجديد على المتجر.')}catch(_){$('designStatus').textContent='تعذر حفظ التصميم في مساحة التخزين.';toast('تعذر حفظ التصميم.')}});
 $('resetDesignBtn').addEventListener('click',()=>{fillDesignForm(defaultDesign);try{localStorage.removeItem('maryam_design');applyStoreDesign(defaultDesign);$('designStatus').textContent='تمت استعادة التصميم الأصلي.';toast('تمت استعادة التصميم الأصلي.')}catch(_){toast('تعذر استعادة التصميم.')}});
}

function linesOf(value){return value.split("\n").map(x=>x.trim()).filter(Boolean)}
function syncAdminOptions(){
 const typeSelect=$("productForm").elements.type,categorySelect=$("productForm").elements.category;
 const oldType=typeSelect.value,oldCategory=categorySelect.value;
 typeSelect.innerHTML=storeSettings.types.map(x=>`<option>${escapeHtml(x)}</option>`).join("");
 categorySelect.innerHTML=storeSettings.categories.map(x=>`<option>${escapeHtml(x)}</option>`).join("");
 if(oldType&&storeSettings.types.includes(oldType))typeSelect.value=oldType;
 if(oldCategory&&storeSettings.categories.includes(oldCategory))categorySelect.value=oldCategory;
}
function loadSettingsForm(){
 $("settingCategories").value=storeSettings.categories.join("\n");
 $("settingTypes").value=storeSettings.types.join("\n");
 $("settingPriceRanges").value=storeSettings.priceRanges.map(r=>`${r.label} | ${r.min} | ${r.max??""}`).join("\n");
 $("settingDeliveryZones").value=storeSettings.deliveryZones.map(z=>`${z.label} | ${z.fee}`).join("\n");
 $("settingWhatsapp").value=storeSettings.whatsapp||"";
}
function saveStoreSettings(event){
 event.preventDefault();
 const categories=linesOf($("settingCategories").value),types=linesOf($("settingTypes").value);
 const priceRanges=linesOf($("settingPriceRanges").value).map(line=>{const [label,min,max]=line.split("|").map(x=>x.trim());return {label,min:Number(min),max:max===""||max===undefined?null:Number(max)}});
 const deliveryZones=linesOf($("settingDeliveryZones").value).map((line,i)=>{const [label,fee]=line.split("|").map(x=>x.trim());return {id:`zone-${i}`,label,fee:Number(fee)}});
 const whatsapp=$("settingWhatsapp").value.replace(/\D/g,"");
 if(!categories.length||!types.length){toast("أضيفي فئة واحدة ونوع منتج واحد على الأقل.");return}
 if(priceRanges.some(r=>!r.label||!Number.isFinite(r.min)||r.min<0||(r.max!==null&&(!Number.isFinite(r.max)||r.max<r.min)))){toast("راجعي الفئات السعرية: الاسم | الحد الأدنى | الحد الأقصى.");return}
 if(deliveryZones.length<1||deliveryZones.some(z=>!z.label||!Number.isFinite(z.fee)||z.fee<0)){toast("أضيفي منطقة توصيل واحدة على الأقل ورسماً صحيحاً.");return}
 if(!/^\d{10,15}$/.test(whatsapp)){toast("أدخلي رقم WhatsApp دولياً من 10 إلى 15 رقماً دون علامة +.");return}
 storeSettings={categories,types,priceRanges,deliveryZones,whatsapp};
 try{localStorage.setItem("maryam_settings",JSON.stringify(storeSettings));loadSettingsForm();syncAdminOptions();toast("تم حفظ إعدادات المتجر بنجاح.")}
 catch(_){toast("تعذر حفظ الإعدادات في مساحة التخزين الحالية.")}
}
$("storeSettingsForm").addEventListener("submit",saveStoreSettings);

function persistProducts(){
 try{localStorage.setItem("maryam_products",JSON.stringify(products));return true}
 catch(err){toast("مساحة التخزين ممتلئة. جرّب صورة أصغر أو احذف صوراً قديمة.");return false}
}
function toast(msg){$("adminToast").textContent=msg;$("adminToast").classList.add("show");setTimeout(()=>$("adminToast").classList.remove("show"),2000)}
function render(){
 $("statProducts").textContent=products.length;$("statOrders").textContent=orders.length;
 $("statPending").textContent=orders.filter(o=>!o.status||o.status==="جديد").length;
 $("statRevenue").textContent=money(orders.reduce((s,o)=>s+Number(o.total||0),0));
 $("productsTable").innerHTML=products.length?products.map(p=>`<tr><td>${escapeHtml(p.name)}</td><td>${escapeHtml(p.category)}</td><td>${money(p.price)}</td><td><button class="table-action" data-edit="${p.id}">تعديل</button><button class="table-action danger" data-delete="${p.id}">حذف</button></td></tr>`).join(""):`<tr><td colspan="4" class="empty-cell">لا توجد منتجات.</td></tr>`;
 $("ordersTable").innerHTML=orders.length?[...orders].reverse().map(o=>`<tr><td>${escapeHtml(o.number||"—")}</td><td>${escapeHtml(o.customer?.name||"—")}</td><td>${escapeHtml(o.customer?.phone||"—")}</td><td>${escapeHtml(o.customer?.city||"—")}</td><td>${money(o.total)}</td><td><select class="status-select" data-status="${escapeHtml(o.number)}">${["جديد","قيد المعالجة","تم الشحن","تم التسليم","ملغي"].map(s=>`<option ${((o.status||"جديد")===s)?"selected":""}>${s}</option>`).join("")}</select></td><td><button class="table-action" data-order="${escapeHtml(o.number)}">عرض</button><button class="table-action danger" data-order-delete="${escapeHtml(o.number)}">حذف</button></td></tr>`).join(""):`<tr><td colspan="7" class="empty-cell">لا توجد طلبات محفوظة في هذا المتصفح حتى الآن.</td></tr>`;
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function closeModals(){document.querySelectorAll(".admin-modal").forEach(x=>x.classList.remove("open"))}
function openProduct(p){
 syncAdminOptions();
 $("productForm").reset();$("productForm").elements.id.value=p?.id||"";
 $("productForm").elements.name.value=p?.name||"";
 $("productForm").elements.description.value=p?.description||"";
 $("productForm").elements.category.value=p?.category||"العناية بالبشرة";
 $("productForm").elements.type.value=p?.type||"أخرى";
 $("productForm").elements.price.value=p?.price||"";$("productForm").elements.symbol.value=p?.symbol||"";
 $("productForm").elements.tag.value=p?.tag||"جديد";
 selectedProductImages=Array.isArray(p?.images)&&p.images.length?p.images:(p?.image?[p.image]:[]);
 $("productImage").value="";
 updateImagePreview();
 $("productModalTitle").textContent=p?"تعديل منتج":"إضافة منتج";
 $("productModal").classList.add("open");
}
function updateImagePreview(){
 const wrap=$("imagePreviewWrap"),list=$("imagePreviewList");
 list.innerHTML=selectedProductImages.map((src,i)=>`<div class="admin-image-thumb"><img src="${src}" alt="صورة المنتج ${i+1}"><button type="button" data-remove-image="${i}" aria-label="إزالة الصورة ${i+1}">×</button></div>`).join("");
 wrap.hidden=!selectedProductImages.length;
}
function resizeProductImage(file){
 return new Promise((resolve,reject)=>{
  if(!file||!file.type.startsWith("image/")){reject(new Error("المرجو اختيار ملف صورة صالح."));return}
  const reader=new FileReader();reader.onerror=()=>reject(new Error("تعذر قراءة الصورة."));
  reader.onload=()=>{const source=new Image();source.onerror=()=>reject(new Error("الصورة غير صالحة."));source.onload=()=>{
   const max=850,scale=Math.min(1,max/Math.max(source.width,source.height));const canvas=document.createElement("canvas");
   canvas.width=Math.max(1,Math.round(source.width*scale));canvas.height=Math.max(1,Math.round(source.height*scale));
   canvas.getContext("2d").drawImage(source,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL("image/jpeg",0.70));
  };source.src=reader.result;};reader.readAsDataURL(file);
 });
}
$("productImage").addEventListener("change",async e=>{
 const files=Array.from(e.target.files||[]);if(!files.length)return;
 if(files.some(file=>file.size>12*1024*1024)){toast("إحدى الصور كبيرة جداً. اختاري صوراً أقل من 12MB لكل صورة.");e.target.value="";return}
 try{const converted=await Promise.all(files.map(resizeProductImage));selectedProductImages.push(...converted);updateImagePreview();toast(`تم تجهيز ${converted.length} صورة. اضغطي حفظ المنتج.`)}
 catch(err){toast(err.message||"تعذر تحميل الصور.");}
 e.target.value="";
});
$("imagePreviewList").addEventListener("click",e=>{const b=e.target.closest("[data-remove-image]");if(!b)return;selectedProductImages.splice(Number(b.dataset.removeImage),1);updateImagePreview();});
$("removeProductImage").addEventListener("click",()=>{selectedProductImages=[];$("productImage").value="";updateImagePreview();});
$("addProductBtn").addEventListener("click",()=>openProduct(null));
$("productModalClose").addEventListener("click",closeModals);$("orderModalClose").addEventListener("click",closeModals);
$("productForm").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.target),id=f.get("id");
 const item={id:id?Number(id):Date.now(),name:f.get("name").trim(),description:f.get("description").trim(),type:f.get("type"),category:f.get("category"),price:Number(f.get("price")),symbol:f.get("symbol").trim()||"◇",tag:f.get("tag").trim()||"جديد",images:selectedProductImages,image:selectedProductImages[0]||""};
 if(id){products=products.map(p=>p.id===Number(id)?item:p)}else products.push(item);
 if(!persistProducts())return;render();closeModals();toast("تم حفظ المنتج");
});
$("productsTable").addEventListener("click",e=>{
 const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
 if(edit){const p=products.find(x=>x.id===Number(edit.dataset.edit));if(p)openProduct(p)}
 if(del&&confirm("هل تريد حذف هذا المنتج؟")){products=products.filter(x=>x.id!==Number(del.dataset.delete));persistProducts();render();toast("تم حذف المنتج")}
});
$("ordersTable").addEventListener("change",e=>{
 if(!e.target.matches("[data-status]"))return;
 const o=orders.find(x=>x.number===e.target.dataset.status);if(o){o.status=e.target.value;localStorage.setItem("maryam_orders",JSON.stringify(orders));render();toast("تم تحديث حالة الطلب")}
});
$("ordersTable").addEventListener("click",e=>{
 const deleteButton=e.target.closest("[data-order-delete]");
 if(deleteButton){
  const orderNumber=deleteButton.dataset.orderDelete;
  const orderToDelete=orders.find(x=>String(x.number)===orderNumber);
  if(!orderToDelete)return;
  const customerName=orderToDelete.customer?.name||"الزبون";
  if(!confirm(`هل تريد حذف طلب ${customerName} رقم ${orderNumber} نهائياً؟ لا يمكن التراجع عن هذا الإجراء.`))return;
  orders=orders.filter(x=>String(x.number)!==orderNumber);
  localStorage.setItem("maryam_orders",JSON.stringify(orders));
  render();toast("تم حذف طلب الزبون بنجاح");return;
 }
 const b=e.target.closest("[data-order]");if(!b)return;const o=orders.find(x=>String(x.number)===b.dataset.order);if(!o)return;
 $("orderDetailContent").innerHTML=`<p>رقم الطلب: <b>${escapeHtml(o.number)}</b><br>الاسم: ${escapeHtml(o.customer?.name)}<br>الهاتف: ${escapeHtml(o.customer?.phone)}<br>المدينة: ${escapeHtml(o.customer?.city)}<br>العنوان: ${escapeHtml(o.customer?.address)}<br>ملاحظات: ${escapeHtml(o.customer?.notes||"—")}<br>منطقة التوصيل: ${escapeHtml(o.customer?.deliveryZoneLabel||"—")}<br>رسوم التوصيل: ${money(o.deliveryFee||0)}<br>طريقة الدفع: الدفع عند الاستلام</p><h3>المنتجات</h3>${(o.items||[]).map(i=>`<div class="order-item"><span>${escapeHtml(i.name)} × ${i.qty}</span><b>${money(i.price*i.qty)}</b></div>`).join("")}<div class="order-item"><b>الإجمالي</b><b>${money(o.total)}</b></div>`;
 $("orderModal").classList.add("open");
});
$("exportBtn").addEventListener("click",()=>{
 const rows=[["رقم الطلب","الاسم","الهاتف","المدينة","العنوان","الإجمالي","الحالة"],...orders.map(o=>[o.number,o.customer?.name,o.customer?.phone,o.customer?.city,o.customer?.address,o.total,o.status||"جديد"])];
 const csv="\ufeff"+rows.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");
 const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="maryam-orders.csv";a.click();URL.revokeObjectURL(url);
});
loadSettingsForm();syncAdminOptions();initDesignCustomizer();render();

// صفحة مستقلة لكل قسم داخل لوحة الإدارة
(function initAdminPages(){
 const links=[...document.querySelectorAll('[data-admin-page]')];
 const pages=[...document.querySelectorAll('.admin-page[data-page]')];
 function showPage(name){
  const allowed=['dashboard','products','orders','settings','design'];
  const page=allowed.includes(name)?name:'dashboard';
  pages.forEach(el=>{el.hidden=el.dataset.page!==page;});
  links.forEach(a=>{const active=a.dataset.adminPage===page;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  if(location.hash!=='#'+page)history.replaceState(null,'','#'+page);
  window.scrollTo({top:0,behavior:'smooth'});
 }
 links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showPage(a.dataset.adminPage);}));
 window.addEventListener('hashchange',()=>showPage(location.hash.slice(1)));
 showPage(location.hash.slice(1)||'dashboard');
})();
