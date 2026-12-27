function pageHome(){return `
<section class="hero glass">
<div><h1>مسیر رسیدن به <span>یک درصد</span> برتر کنکور</h1>
<p>آکادمی یک درصدیا با برنامه‌ریزی شخصی‌سازی‌شده، آزمون‌های تحلیلی و پشتیبانی مستقیم، شما را قدم‌به‌قدم تا رتبه دلخواهتان همراهی می‌کند.</p>
<div class="hero-cta"><a class="btn btn-primary" href="#/signup">شروع رایگان</a><a class="btn" href="#/courses">مشاهده دوره‌ها</a></div></div>
<div class="hero-art"><div class="ring"></div><p class="muted center">هر روز یک قدم کوچک، یک درصد بیشتر</p></div>
</section>
<section class="section grid g4">
<div class="glass stat"><b>${fa(1240)}</b><span>دانش‌آموز فعال</span></div>
<div class="glass stat"><b>${fa(38)}</b><span>دوره تخصصی</span></div>
<div class="glass stat"><b>${fa(96)}%</b><span>رضایت دانش‌آموزان</span></div>
<div class="glass stat"><b>${fa(12)}</b><span>سال تجربه</span></div>
</section>
<section class="section"><h2 class="center" style="margin-bottom:22px">چرا یک درصدیا؟</h2>
<div class="grid g3">
<div class="glass card"><h3>برنامه‌ریزی هوشمند</h3><p class="muted">برنامه مطالعه اختصاصی بر اساس سطح فعلی و هدف شما.</p></div>
<div class="glass card"><h3>آزمون‌های تحلیلی</h3><p class="muted">تحلیل دقیق هر آزمون و شناسایی نقاط ضعف.</p></div>
<div class="glass card"><h3>پشتیبانی مستقیم</h3><p class="muted">ارتباط با مشاور و رفع اشکال درسی در تمام هفته.</p></div>
</div></section>`;}

async function pageCourses(){
const {data,error}=await sb.from('courses').select('*').eq('is_active',true).order('created_at');
if(error)return `<div class="glass card"><h3>خطا در دریافت دوره‌ها</h3><p class="muted">${esc(error.message)}</p></div>`;
const list=data||[];
return `<section class="section"><h2 style="margin-bottom:6px">دوره‌های یک درصدیا</h2>
<p class="muted" style="margin-bottom:22px">${fa(list.length)} دوره فعال</p>
<div class="grid g3">${list.map(c=>`<div class="glass card">
<span class="badge badge-info">${esc(c.category||'عمومی')}</span>
<h3 style="margin-top:10px">${esc(c.title)}</h3>
<p class="muted">${esc(c.description||'')}</p>
<div class="row mt"><span class="badge badge-ok">${fa(Number(c.price||0).toLocaleString('en-US'))} تومان</span>
<span class="spacer"></span>
<button class="btn btn-sm btn-primary" data-enroll="${c.id}">ثبت‌نام در دوره</button></div></div>`).join('')||'<p class="muted">هنوز دوره‌ای ثبت نشده است.</p>'}</div></section>`;}

function pageTools(){return `<section class="section">
<div class="panel-head"><div><h2>مرکز ابزارهای مطالعه</h2><p class="muted">تمرکزت را بساز، زمانت را ثبت کن و هر روز یک درصد جلوتر برو.</p></div><span class="badge badge-info">ذخیره روی همین دستگاه</span></div>
<div class="grid g2"><div class="glass card timer-card"><div class="panel-head"><h3>تایمر پومودورو</h3><span id="timerMode" class="badge badge-warn">تمرکز</span></div><div id="timerDisplay" class="timer-display">۲۵:۰۰</div><div class="bar"><i id="timerProgress" style="width:0%"></i></div><div class="row mt"><button class="btn btn-primary" id="timerStart">شروع تمرکز</button><button class="btn" id="timerReset">بازنشانی</button></div><div class="row mt"><button class="btn btn-sm" data-minutes="25">کلاسیک ۲۵</button><button class="btn btn-sm" data-minutes="50">عمیق ۵۰</button><button class="btn btn-sm" data-minutes="90">اسپرینت ۹۰</button></div></div>
<div class="glass card"><h3>ثبت سریع مطالعه</h3><p class="muted">جلسه امروزت را ثبت کن تا آمار شخصی‌ات را بهتر ببینی.</p><form id="studyLogForm" class="form mt"><div class="grid g2"><div class="field"><label>درس</label><input name="subject" required placeholder="مثلاً زیست‌شناسی"></div><div class="field"><label>دقیقه</label><input name="minutes" type="number" min="1" required placeholder="۴۵"></div></div><div class="field"><label>نوع فعالیت</label><select name="kind"><option>مطالعه</option><option>تست</option><option>مرور</option><option>جمع‌بندی</option></select></div><button class="btn btn-primary" type="submit">ثبت جلسه</button></form><div id="studyLogSummary" class="study-summary mt"></div></div></div></section>`;}

function pageAbout(){return `<section class="section glass card">
<h2>درباره یک درصدیا</h2>
<p class="muted mt">آکادمی یک درصدیا از سال ۱۳۹۳ با هدف کمک به دانش‌آموزان کنکوری آغاز به کار کرد. باور ما این است که موفقیت در کنکور نتیجه یک برنامه درست و پیگیری مستمر است، نه فقط ساعت مطالعه زیاد.</p>
<p class="muted mt">تیم ما شامل مشاوران تحصیلی، دبیران متخصص و تحلیلگران آزمون است که در کنار هم مسیر هر دانش‌آموز را شخصی‌سازی می‌کنند.</p></section>`;}

function pageContact(){return `<section class="section" style="max-width:560px;margin:0 auto"><div class="glass card">
<h2>تماس با ما</h2><p class="muted" style="margin-bottom:16px">سوال یا پیشنهادی دارید؟ برای ما بنویسید.</p>
<form class="form" id="contactForm">
<div class="field"><label>نام و نام خانوادگی</label><input name="name" required placeholder="مثلاً علی رضایی"></div>
<div class="field"><label>ایمیل</label><input name="email" type="email" required placeholder="you@example.com"></div>
<div class="field"><label>پیام</label><textarea name="message" required placeholder="متن پیام..."></textarea></div>
<button class="btn btn-primary" type="submit">ارسال پیام</button></form></div></section>`;}

function pageLogin(){return `<div class="auth-wrap"><div class="glass card">
<h2>ورود به حساب</h2><p class="muted" style="margin-bottom:18px">برای دیدن پنل خود وارد شوید.</p>
<form class="form" id="loginForm">
<div class="field"><label>ایمیل</label><input name="email" type="email" required autocomplete="email"></div>
<div class="field"><label>رمز عبور</label><input name="password" type="password" required autocomplete="current-password"></div>
<button class="btn btn-primary" type="submit">ورود</button></form>
<p class="muted mt">حساب ندارید؟ <a href="#/signup" style="color:#22d3ee">ثبت‌نام کنید</a></p></div></div>`;}

function pageSignup(){return `<div class="auth-wrap"><div class="glass card">
<h2>ثبت‌نام دانش‌آموز</h2><p class="muted" style="margin-bottom:18px">حساب خود را بسازید و مسیر را شروع کنید.</p>
<form class="form" id="signupForm">
<div class="field"><label>نام و نام خانوادگی</label><input name="full_name" required></div>
<div class="field"><label>ایمیل</label><input name="email" type="email" required autocomplete="email"></div>
<div class="field"><label>شماره موبایل</label><input name="phone" placeholder="09xxxxxxxxx"></div>
<div class="field"><label>پایه تحصیلی</label><select name="grade"><option>دهم</option><option>یازدهم</option><option selected>دوازدهم</option><option>فارغ‌التحصیل</option></select></div>
<div class="field"><label>رمز عبور</label><input name="password" type="password" required minlength="6" autocomplete="new-password"></div>
<button class="btn btn-primary" type="submit">ساخت حساب</button></form>
<p class="muted mt">حساب دارید؟ <a href="#/login" style="color:#22d3ee">وارد شوید</a></p></div></div>`;}

async function pageDashboard(){
if(!SESSION)return pageLogin();
const uid=SESSION.user.id;
const {data:enr}=await sb.from('enrollments').select('*, courses(title,category)').eq('student_id',uid);
const list=enr||[];const avg=list.length?Math.round(list.reduce((a,b)=>a+(b.progress||0),0)/list.length):0;
const logs=JSON.parse(localStorage.getItem('yekdarsadia-study-logs')||'[]');const minutes=logs.reduce((a,x)=>a+Number(x.minutes||0),0);
return `<div class="student-page"><header class="student-topbar glass"><a class="student-brand" href="#/dashboard"><span class="brand-badge">۱٪</span><span><b>یک درصدیا</b><small>پنل دانش‌آموز</small></span></a><div class="student-top-actions"><span class="student-date">امروز، ${fa(new Date().toLocaleDateString('fa-IR'))}</span><button class="icon-btn" title="اعلان‌ها">◌</button><button class="student-avatar">${esc((PROFILE&&PROFILE.full_name||'د')[0])}</button></div></header>
<div class="student-layout"><aside class="student-sidebar glass"><div class="student-profile"><div class="profile-avatar">${esc((PROFILE&&PROFILE.full_name||'د')[0])}</div><b>${esc((PROFILE&&PROFILE.full_name)||'دانش‌آموز')}</b><span class="muted">${esc((PROFILE&&PROFILE.grade)||'پایه تحصیلی')}</span></div><nav class="student-menu"><a class="active" href="#/dashboard"><span>⌂</span> نمای کلی</a><a href="#/tools"><span>◷</span> زمان مطالعه</a><a href="#/courses"><span>▣</span> دوره‌های من</a><a href="#/contact"><span>?</span> پشتیبانی</a></nav><button class="student-logout" id="studentLogout">خروج از حساب</button></aside>
<main class="student-main"><section class="dashboard-gap"><p class="eyebrow">داشبورد شخصی تو</p><h1>سلام ${esc((PROFILE&&PROFILE.full_name)||'دانش‌آموز')}، آماده‌ای امروز پیشرفت کنی؟</h1><p class="muted">هر روز یک قدم کوچک؛ همین قدم‌ها تو را به هدف بزرگت نزدیک می‌کنند.</p></section><section class="dashboard-grid"><div class="dashboard-content"><div class="dashboard-stats"><div class="dash-stat glass"><span>دوره‌های ثبت‌نام‌شده</span><b>${fa(list.length)}</b><i>▣</i></div><div class="dash-stat glass"><span>میانگین پیشرفت</span><b>${fa(avg)}٪</b><i>↗</i></div><div class="dash-stat glass"><span>مطالعه امروز</span><b>${fa(minutes)} <small>دقیقه</small></b><i>◷</i></div></div><div class="glass dashboard-panel"><div class="panel-head"><div><h2>ادامه مسیر یادگیری</h2><p class="muted">آخرین دوره‌ها و میزان پیشرفت تو</p></div><a class="btn btn-sm" href="#/courses">همه دوره‌ها</a></div>${list.length?list.map(e=>`<div class="course-progress"><div class="row"><b>${esc(e.courses?e.courses.title:'دوره آموزشی')}</b><span class="spacer"></span><span class="badge badge-info">${fa(e.progress||0)}٪</span></div><div class="bar"><i style="width:${e.progress||0}%"></i></div></div>`).join(''):'<div class="empty-state"><span>✦</span><p>هنوز دوره‌ای شروع نکرده‌ای.</p><a class="btn btn-primary btn-sm" href="#/courses">مشاهده دوره‌ها</a></div>'}</div></div><aside class="dashboard-side"><div class="glass daily-card"><div class="panel-head"><h3>هدف امروز</h3><span class="badge badge-ok">در مسیر</span></div><div class="goal-ring"><strong>${fa(Math.min(100,minutes?Math.round(minutes/180*100):0))}٪</strong><span>تکمیل هدف</span></div><p class="muted center">هدف پیشنهادی: ۱۸۰ دقیقه مطالعه</p><a class="btn btn-primary" href="#/tools">شروع مطالعه</a></div><div class="glass quote-card"><span>“</span><p>موفقیت، جمع تلاش‌های کوچک و مداوم است.</p><small>— مسیر یک درصدی</small></div></aside></section></main></div></div>`;}


async function pageAdmin(){
if(!SESSION)return pageLogin();
if(!PROFILE||PROFILE.role!=='admin')return `<div class="glass card"><h3>دسترسی محدود</h3><p class="muted">این بخش فقط برای مدیران است.</p><a class="btn mt" href="#/">بازگشت</a></div>`;
const [c,e,p]=await Promise.all([
 sb.from('courses').select('*').order('created_at'),
 sb.from('enrollments').select('*, courses(title)'),
 sb.from('profiles').select('*').order('created_at')]);
const cs=c.data||[],es=e.data||[],ps=p.data||[];
return `<div class="glass card"><div class="panel-head"><h2>پنل مدیریت</h2>
<button class="btn btn-sm btn-primary" id="addCourseBtn">+ دوره جدید</button></div>
<div class="grid g4">
<div class="glass stat"><b>${fa(cs.length)}</b><span>دوره</span></div>
<div class="glass stat"><b>${fa(ps.length)}</b><span>دانش‌آموز</span></div>
<div class="glass stat"><b>${fa(es.length)}</b><span>ثبت‌نام</span></div>
<div class="glass stat"><b>${fa(cs.filter(x=>x.is_active).length)}</b><span>دوره فعال</span></div>
</div></div>
<div class="glass card mt"><h3>دوره‌ها</h3><div class="table-wrap mt"><table><thead><tr><th>عنوان</th><th>دسته</th><th>قیمت</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>
${cs.map(x=>`<tr><td>${esc(x.title)}</td><td>${esc(x.category||'-')}</td><td>${fa(Number(x.price||0).toLocaleString('en-US'))}</td>
<td><span class="badge ${x.is_active?'badge-ok':'badge-err'}">${x.is_active?'فعال':'غیرفعال'}</span></td>
<td><button class="btn btn-sm btn-danger" data-delcourse="${x.id}">حذف</button></td></tr>`).join('')||'<tr><td colspan="5" class="muted">دوره‌ای نیست</td></tr>'}
</tbody></table></div></div>
<div class="glass card mt"><h3>دانش‌آموزان</h3><div class="table-wrap mt"><table><thead><tr><th>نام</th><th>پایه</th><th>نقش</th><th>تاریخ</th></tr></thead><tbody>
${ps.map(x=>`<tr><td>${esc(x.full_name||'-')}</td><td>${esc(x.grade||'-')}</td><td><span class="badge ${x.role==='admin'?'badge-warn':'badge-info'}">${x.role==='admin'?'مدیر':'دانش‌آموز'}</span></td><td>${esc((x.created_at||'').slice(0,10))}</td></tr>`).join('')||'<tr><td colspan="4" class="muted">کاربری نیست</td></tr>'}
</tbody></table></div></div>
<div class="glass card mt"><h3>ثبت‌نام‌ها</h3><div class="table-wrap mt"><table><thead><tr><th>دانش‌آموز</th><th>دوره</th><th>پیشرفت</th></tr></thead><tbody>
${es.map(x=>`<tr><td>${esc(x.student_name||'-')}</td><td>${esc(x.courses?x.courses.title:'-')}</td><td>${fa(x.progress||0)}%</td></tr>`).join('')||'<tr><td colspan="3" class="muted">ثبت‌نامی نیست</td></tr>'}
</tbody></table></div></div>`;}

function bindPage(h){
if(h==='dashboard'){const out=$('#studentLogout');if(out)out.onclick=async()=>{await sb.auth.signOut();SESSION=null;PROFILE=null;toast('از حساب خارج شدید');location.hash='#/';};}
if(h==='tools'){
const key='yekdarsadia-study-logs';let logs=JSON.parse(localStorage.getItem(key)||'[]');let totalSeconds=25*60,remaining=totalSeconds,running=false,timer=null;
const display=$('#timerDisplay'),progress=$('#timerProgress'),start=$('#timerStart'),mode=$('#timerMode');const faTime=s=>{const m=Math.floor(s/60),sec=s%60;return fa(String(m).padStart(2,'0'))+':'+fa(String(sec).padStart(2,'0'));};const paint=()=>{display.textContent=faTime(remaining);progress.style.width=((1-remaining/totalSeconds)*100)+'%';};const reset=()=>{clearInterval(timer);running=false;remaining=totalSeconds;start.textContent='شروع تمرکز';mode.textContent='تمرکز';mode.className='badge badge-warn';paint();};
start.onclick=()=>{if(running){clearInterval(timer);running=false;start.textContent='ادامه تمرکز';return;}running=true;start.textContent='توقف موقت';timer=setInterval(()=>{remaining--;paint();if(remaining<=0){clearInterval(timer);running=false;start.textContent='شروع دوباره';mode.textContent='استراحت';mode.className='badge badge-ok';toast('آفرین! زمان تمرکز تمام شد.','ok');}},1000);};$('#timerReset').onclick=reset;document.querySelectorAll('[data-minutes]').forEach(b=>b.onclick=()=>{totalSeconds=Number(b.dataset.minutes)*60;reset();});paint();
const summary=$('#studyLogSummary');const renderLogs=()=>{const mins=logs.reduce((a,x)=>a+Number(x.minutes),0);summary.innerHTML=`<div class="row"><b>${fa(logs.length)} جلسه</b><span class="spacer"></span><span class="badge badge-info">${fa(mins)} دقیقه امروز</span></div>${logs.slice(-3).reverse().map(x=>`<p class="muted mt">${esc(x.subject)} — ${fa(x.minutes)} دقیقه · ${esc(x.kind)}</p>`).join('')}`;};renderLogs();$('#studyLogForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);logs.push({subject:f.get('subject'),minutes:f.get('minutes'),kind:f.get('kind'),at:Date.now()});localStorage.setItem(key,JSON.stringify(logs));e.target.reset();renderLogs();toast('جلسه مطالعه ثبت شد','ok');};}
const lf=$('#loginForm');
if(lf)lf.onsubmit=async ev=>{ev.preventDefault();const f=new FormData(lf);
const b=lf.querySelector('button');b.disabled=true;b.textContent='در حال ورود…';
const {error}=await sb.auth.signInWithPassword({email:f.get('email'),password:f.get('password')});
if(error){toast('ورود ناموفق: '+error.message,'err');b.disabled=false;b.textContent='ورود';return;}
await loadSession();toast('خوش آمدید!','ok');location.hash='#/'+(PROFILE&&PROFILE.role==='admin'?'admin':'dashboard');};
const sf=$('#signupForm');
if(sf)sf.onsubmit=async ev=>{ev.preventDefault();const f=new FormData(sf);
const b=sf.querySelector('button');b.disabled=true;b.textContent='در حال ساخت…';
const {data,error}=await sb.auth.signUp({email:f.get('email'),password:f.get('password'),options:{data:{full_name:f.get('full_name'),phone:f.get('phone'),grade:f.get('grade')}}});
if(error){toast('ثبت‌نام ناموفق: '+error.message,'err');b.disabled=false;b.textContent='ساخت حساب';return;}
if(data.session){await loadSession();toast('حساب ساخته شد','ok');location.hash='#/dashboard';}
else{toast('حساب ساخته شد؛ لطفاً ایمیل خود را تأیید کنید','ok');b.disabled=false;b.textContent='ساخت حساب';}
};
const cf=$('#contactForm');
if(cf)cf.onsubmit=async ev=>{ev.preventDefault();const f=new FormData(cf);
const {error}=await sb.from('messages').insert({name:f.get('name'),email:f.get('email'),message:f.get('message')});
if(error){toast('ارسال نشد: '+error.message,'err');return;}
toast('پیام شما ثبت شد','ok');cf.reset();};
document.querySelectorAll('[data-enroll]').forEach(btn=>btn.onclick=async()=>{
if(!SESSION){toast('برای ثبت‌نام ابتدا وارد شوید','err');location.hash='#/login';return;}
const cid=btn.dataset.enroll;btn.disabled=true;
const {error}=await sb.from('enrollments').insert({student_id:SESSION.user.id,course_id:cid,student_name:(PROFILE&&PROFILE.full_name)||SESSION.user.email,progress:0});
if(error){toast('ثبت‌نام انجام نشد: '+error.message,'err');btn.disabled=false;return;}
toast('در دوره ثبت‌نام شدید','ok');btn.textContent='ثبت‌نام شد ✓';});
const ac=$('#addCourseBtn');
if(ac)ac.onclick=()=>{openModal('دوره جدید',`<form class="form" id="courseForm">
<div class="field"><label>عنوان دوره</label><input name="title" required></div>
<div class="field"><label>دسته</label><input name="category" placeholder="ریاضی، تجربی، انسانی"></div>
<div class="field"><label>توضیح</label><textarea name="description"></textarea></div>
<div class="field"><label>قیمت (تومان)</label><input name="price" type="number" value="0"></div>
<button class="btn btn-primary" type="submit">ذخیره دوره</button></form>`);
$('#courseForm').onsubmit=async ev=>{ev.preventDefault();const f=new FormData(ev.target);
const {error}=await sb.from('courses').insert({title:f.get('title'),category:f.get('category'),description:f.get('description'),price:Number(f.get('price')||0),is_active:true});
if(error){toast('ذخیره نشد: '+error.message,'err');return;}
closeModal();toast('دوره اضافه شد','ok');route();};};
document.querySelectorAll('[data-delcourse]').forEach(b=>b.onclick=async()=>{
if(!confirm('این دوره حذف شود؟'))return;
const {error}=await sb.from('courses').delete().eq('id',b.dataset.delcourse);
if(error){toast('حذف نشد: '+error.message,'err');return;}
toast('دوره حذف شد','ok');route();});
}
