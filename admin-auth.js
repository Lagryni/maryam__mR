/* Front-end sign-in gate. This is a convenience barrier, NOT server-side authentication. */
(()=>{
  "use strict";
  const USERNAME = "maryam_stor";
  const SALT_B64 = "TUFSWUFNX0JFQVVUWV9BRE1JTl8yMDI2X3Yx";
  const HASH_B64 = "jt0ISrvgE2cl5Ywb5Mv3z+jh+VRIGsb/S5wyY3qlIww=";
  const ITERATIONS = 310000;
  const SESSION_KEY = "maryam_admin_session_v1";
  const IDLE_LIMIT = 15 * 60 * 1000;
  const login = document.getElementById("adminLogin");
  const app = document.getElementById("adminApp");
  const form = document.getElementById("adminLoginForm");
  const error = document.getElementById("adminLoginError");
  const submit = document.getElementById("adminLoginSubmit");
  const passwordInput = document.getElementById("adminPassword");
  const toggle = document.getElementById("toggleAdminPassword");
  const enc = new TextEncoder();
  const fromB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const toB64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
  let lastActivity = Date.now();
  let failures = 0;
  let lockedUntil = 0;

  function setMessage(message, type="error"){
    error.textContent = message;
    error.className = "login-error" + (type ? " " + type : "");
  }
  async function derive(password){
    if(!window.isSecureContext || !window.crypto || !window.crypto.subtle){
      throw new Error("secure_crypto_unavailable");
    }
    const key = await window.crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
    return window.crypto.subtle.deriveBits({name:"PBKDF2",salt:fromB64(SALT_B64),iterations:ITERATIONS,hash:"SHA-256"},key,256);
  }
  function equal(a,b){
    const x=fromB64(a),y=fromB64(b); if(x.length!==y.length)return false;
    let d=0; for(let i=0;i<x.length;i++)d|=x[i]^y[i]; return d===0;
  }
  function showApp(){
    login.hidden=true; app.hidden=false; document.body.classList.remove("admin-locked");
    lastActivity=Date.now(); sessionStorage.setItem(SESSION_KEY,String(lastActivity));
  }
  function showLogin(message="", type="info"){
    sessionStorage.removeItem(SESSION_KEY); app.hidden=true; login.hidden=false;
    document.body.classList.add("admin-locked"); setMessage(message,type);
    passwordInput.value="";
    passwordInput.type="password";
    toggle.textContent="إظهار"; toggle.setAttribute("aria-label","إظهار كلمة المرور"); toggle.setAttribute("aria-pressed","false");
  }

  toggle.addEventListener("click",()=>{
    const reveal=passwordInput.type==="password";
    passwordInput.type=reveal?"text":"password";
    toggle.textContent=reveal?"إخفاء":"إظهار";
    toggle.setAttribute("aria-label",reveal?"إخفاء كلمة المرور":"إظهار كلمة المرور");
    toggle.setAttribute("aria-pressed",String(reveal));
    passwordInput.focus();
  });

  const saved=Number(sessionStorage.getItem(SESSION_KEY)||0);
  if(saved && Date.now()-saved<IDLE_LIMIT) showApp(); else showLogin();

  form.addEventListener("submit",async e=>{
    e.preventDefault();
    if(Date.now()<lockedUntil){setMessage("محاولات كثيرة. يرجى الانتظار دقيقة ثم المحاولة مجدداً.");return;}
    const username=document.getElementById("adminUsername").value.trim();
    const password=passwordInput.value;
    if(!username || !password){setMessage("يرجى إدخال اسم المستخدم وكلمة المرور.");return;}
    submit.disabled=true; submit.textContent="جارٍ التحقق…"; setMessage("يتم التحقق من بيانات الدخول…","info");
    try{
      const digest=toB64(await derive(password));
      if(username===USERNAME && equal(digest,HASH_B64)){
        failures=0; form.reset(); setMessage("تم تسجيل الدخول بنجاح. جارٍ فتح لوحة التحكم…","success");
        window.setTimeout(showApp,450);
      }else{
        failures++; setMessage("بيانات الدخول غير صحيحة. تحققي من اسم المستخدم وكلمة المرور ثم حاولي مجدداً.");
        if(failures>=5){lockedUntil=Date.now()+60000;failures=0;setMessage("تم إيقاف المحاولات مؤقتاً لمدة دقيقة بسبب تكرار البيانات غير الصحيحة.");}
      }
    }catch(err){
      console.error("Admin sign-in verification failed:",err);
      setMessage("تعذّر تشغيل التحقق الآمن. افتحي الموقع عبر HTTPS أو عبر خادم محلي (localhost)، ولا تفتحيه من معاينة ملفات ZIP.");
    }finally{
      submit.disabled=false; submit.textContent="تسجيل الدخول";
    }
  });
  document.getElementById("adminLogoutBtn").addEventListener("click",()=>showLogin("تم تسجيل الخروج بنجاح.","success"));
  ["pointerdown","keydown","mousemove","touchstart"].forEach(evt=>document.addEventListener(evt,()=>{
    if(!app.hidden){lastActivity=Date.now();sessionStorage.setItem(SESSION_KEY,String(lastActivity));}
  },{passive:true}));
  window.setInterval(()=>{if(!app.hidden && Date.now()-lastActivity>IDLE_LIMIT)showLogin("انتهت الجلسة بسبب عدم النشاط. سجّلي الدخول مجدداً.","info");},30000);
})();
