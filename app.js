const SUPABASE_URL='https://lxcvvdtjwmxgpedeirke.supabase.co';
const SUPABASE_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx4Y3Z2ZHRqd214Z3BlZGVpcmtlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzODA0NjQsImV4cCI6MjExMzk1NjQ2NH0.xQTZwh1DMT0BT48gTn5R0ujOTGHFtVO2keqgVu232I0';
const sb=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const $=(s,r=document)=>r.querySelector(s);
const app=$('#app');
let SESSION=null,PROFILE=null;
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(m,t=''){const e=$('#toast');e.textContent=m;e.className='toast show '+t;clearTimeout(e._h);e._h=setTimeout(()=>e.className='toast '+t,3200);}
function openModal(t,h){$('#modalTitle').textContent=t;$('#modalBody').innerHTML=h;$('#modal').classList.remove('hidden');}
function closeModal(){$('#modal').classList.add('hidden');}
$('#modalClose').onclick=closeModal;
$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal();};
async function loadSession(){
  const {data}=await sb.auth.getSession();
  SESSION=data.session;
  if(SESSION){
    const {data:p}=await sb.from('profiles').select('*').eq('id',SESSION.user.id).maybeSingle();
    PROFILE=p;
  }else{PROFILE=null;}
  renderNav();
}
function renderNav(){
  const b=$('#navActions');
  if(SESSION){
    const adm=PROFILE&&PROFILE.role==='admin';
    b.innerHTML='<a class="btn btn-ghost" href="#/'+(adm?'admin':'dashboard')+'">'+(adm?'پنل مدیریت':'پنل من')+'</a><button class="btn btn-primary" id="logoutBtn">خروج</button>';
    $('#logoutBtn').onclick=async()=>{await sb.auth.signOut();SESSION=null;PROFILE=null;toast('خارج شدید');location.hash='#/';};
  }else{
    b.innerHTML='<a class="btn btn-ghost" href="#/login">ورود</a><a class="btn btn-primary" href="#/signup">ثبت‌نام</a>';
  }
}
async function route(){
  const h=(location.hash||'#/').replace('#/','').split('?')[0]||'home';
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.toggle('active',a.dataset.nav===h));
  app.innerHTML='<div class="glass card center">در حال بارگذاری…</div>';
  let html='';
  try{
    if(h==='home')html=pageHome();
    else if(h==='courses')html=await pageCourses();
    else if(h==='tools')html=pageTools();
    else if(h==='activity')html=pageActivity();
    else if(h==='about')html=pageAbout();
    else if(h==='contact')html=pageContact();
    else if(h==='login')html=pageLogin();
    else if(h==='signup')html=pageSignup();
    else if(h==='dashboard')html=await pageDashboard();
    else if(h==='admin')html=await pageAdmin();
    else html='<div class="glass card"><h3>صفحه یافت نشد</h3><a class="btn mt" href="#/">بازگشت</a></div>';
  }catch(e){html='<div class="glass card"><h3>خطا</h3><p class="muted">'+esc(e.message)+'</p></div>';}
  app.innerHTML=html;
  bindPage(h);
  window.scrollTo({top:0,behavior:'smooth'});
}
window.addEventListener('hashchange',route);
(async()=>{await loadSession();await route();})();
