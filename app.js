const demoAppointments=[{name:"سارة بن علي",doctor:"د. بن عيسى",date:"14 ديسمبر 2026",time:"09:30",status:"مؤكد",tone:"green"},{name:"محمد قادري",doctor:"د. لعرقيش",date:"14 ديسمبر 2026",time:"10:00",status:"قيد الانتظار",tone:"orange"},{name:"ليلى عمار",doctor:"د. زبيري",date:"14 ديسمبر 2026",time:"11:15",status:"مؤكد",tone:"green"},{name:"يوسف ناصر",doctor:"د. بن عيسى",date:"14 ديسمبر 2026",time:"12:00",status:"مرفوض",tone:"gray"}];
const sections=[["dashboard","⌂","لوحة التحكم","Dashboard"],["patients","♙","المرضى","Patients"],["doctors","✚","الأطباء","Doctors"],["appointments","▦","المواعيد","Appointments"],["waiting","◷","قائمة الانتظار","Waiting list"],["records","▤","الملفات الطبية","Medical records"],["treatments","✧","خطط العلاج","Treatment plans"],["payments","د.ج","المدفوعات","Payments"],["messages","✉","الرسائل","Messages"],["reports","▥","التقارير","Reports"],["settings","⚙","الإعدادات","Settings"]];
let current="dashboard",english=false;
const nav=document.getElementById("navigation"),content=document.getElementById("pageContent");
function renderNav(){nav.innerHTML=sections.map(s=>`<button class="${current===s[0]?"active":""}" data-page="${s[0]}"><span class="nav-icon">${s[1]}</span>${english?s[3]:s[2]}</button>`).join("");nav.querySelectorAll("button").forEach(b=>b.onclick=()=>{current=b.dataset.page;renderNav();renderPage();document.getElementById("sidebar").classList.remove("open")})}
const names={dashboard:["لوحة التحكم","Dashboard"],patients:["إدارة المرضى","Patient management"],doctors:["إدارة الأطباء","Doctors management"],appointments:["إدارة المواعيد","Appointment management"],waiting:["قائمة الانتظار","Waiting list"],records:["الملفات الطبية","Medical records"],treatments:["خطط العلاج","Treatment plans"],payments:["الحسابات والمدفوعات","Payments"],messages:["الرسائل","Messages"],reports:["التقارير والإحصائيات","Reports & analytics"],settings:["الإعدادات","Settings"]};
function heading(id,desc,action=""){return `<div class="page-heading"><div><h1>${english?names[id][1]:names[id][0]}</h1><p>${desc}</p></div>${action?`<button class="primary-btn" onclick="toast('هذه الخاصية ستُفعّل بعد ربط قاعدة البيانات')">＋ ${action}</button>`:""}</div>`}
function tableRows(){return demoAppointments.map(a=>`<tr><td><div class="person"><span class="person-badge">${a.name[0]}</span>${a.name}</div></td><td>${a.doctor}</td><td>${a.date}</td><td dir="ltr">${a.time}</td><td><span class="status ${a.tone}">${a.status}</span></td></tr>`).join("")}
function dashboard(){return `<div class="notice">⚑ هذه نسخة واجهة أولية ببيانات تجريبية فقط. لم يتم بعد ربط تسجيل الدخول أو قاعدة بيانات المرضى.</div>${heading("dashboard","مرحبًا بك في نظام إدارة عيادة BENAISSA","موعد جديد")}<div class="stats-grid">${[["إجمالي المرضى","248","♙","مسجلون في النظام"],["مواعيد اليوم","18","▦","4 طلبات جديدة"],["الأطباء","4","✚","أطباء نشطون"],["مداخيل الشهر","185,000 دج","◈","بيانات تجريبية"]].map(x=>`<article class="stat-card"><div class="stat-top"><span>${x[0]}</span><span class="stat-icon">${x[2]}</span></div><div class="stat-number">${x[1]}</div><div class="stat-note">${x[3]}</div></article>`).join("")}</div><div class="dashboard-grid"><section class="panel"><div class="panel-title"><h3>المواعيد الأخيرة</h3><a onclick="go('appointments')">عرض الكل ←</a></div><div class="table-wrap"><table><thead><tr><th>المريض</th><th>الطبيب</th><th>التاريخ</th><th>الوقت</th><th>الحالة</th></tr></thead><tbody>${tableRows()}</tbody></table></div></section><section class="panel"><div class="panel-title"><h3>آخر النشاطات</h3><a>اليوم</a></div><div class="activity"><div class="activity-item"><span class="activity-dot"></span><div><strong>تم تسجيل مريض جديد</strong><small>منذ 15 دقيقة · بيانات تجريبية</small></div></div><div class="activity-item"><span class="activity-dot"></span><div><strong>تم تأكيد موعد</strong><small>منذ 42 دقيقة · بيانات تجريبية</small></div></div><div class="activity-item"><span class="activity-dot"></span><div><strong>تم تحديث ملف طبي</strong><small>منذ ساعة · بيانات تجريبية</small></div></div></div></section></div>`}
const modules={patients:[["♙","قائمة المرضى","البحث وإدارة الملفات"],["＋","إضافة مريض","فتح ملف مريض جديد"],["▤","السجل الطبي","تاريخ الزيارات والملاحظات"]],doctors:[["✚","قائمة الأطباء","التخصصات وحالة الحساب"],["◷","أوقات العمل","ضبط جداول الأطباء"],["♙","توزيع المرضى","ربط المريض بالطبيب"]],appointments:[["▦","كل المواعيد","الطلبات والحجوزات"],["✓","طلبات جديدة","قبول أو رفض الطلبات"],["◷","مواعيد الرجوع","متابعة الزيارات القادمة"]],waiting:[["◷","قائمة اليوم","ترتيب المرضى"],["#","أرقام الانتظار","إدارة الدور"]],records:[["▤","الملفات الطبية","ملفات المرضى"],["✧","مخطط الأسنان","حالة كل سن"],["＋","تسجيل زيارة","التشخيص والملاحظات"]],treatments:[["✧","خطط العلاج","إنشاء ومتابعة الخطط"],["✓","العلاجات المنجزة","متابعة تقدم العلاج"]],payments:[["دج","سجل المدفوعات","الفواتير والتحصيل"],["◈","المبالغ المتبقية","الديون والمستحقات"]],messages:[["✉","صندوق الرسائل","مراسلات المرضى"],["↗","إرسال رسالة","التواصل مع المريض"]],reports:[["▥","إحصائيات العيادة","ملخص الأداء"],["▤","تقارير مالية","المداخيل والمصاريف"],["⇩","تصدير التقارير","PDF والطباعة"]],settings:[["⚙","إعدادات العيادة","البيانات والهوية"],["🌐","اللغة","العربية والفرنسية"],["♧","الصلاحيات","إدارة الوصول"]]};
function modulePage(id){let arr=modules[id]||[];return `${heading(id,"إدارة وتنظيم "+names[id][0],"إضافة جديد")}<div class="module-grid">${arr.map(m=>`<button class="module-card" onclick="toast('سيتم تفعيل هذه الوحدة عند ربط قاعدة البيانات')"><span class="stat-icon">${m[0]}</span><strong>${m[1]}</strong><small>${m[2]}</small></button>`).join("")}</div><section class="panel" style="margin-top:16px"><div class="empty-state">هذه الوحدة جاهزة من ناحية الواجهة، وسيتم ربط وظائفها وقاعدة بياناتها في المرحلة التالية.</div></section>`}

async function patientsPage(){
  if(!window.db){return `<div class="notice">قاعدة البيانات غير مهيأة.</div>${heading("patients","إدارة ملفات المرضى")}`;}
  const {data:{user}}=await window.db.auth.getUser();
  if(!user){return `<div class="notice">يجب تسجيل الدخول بحساب المدير للوصول إلى ملفات المرضى.</div>${heading("patients","ابحث عن مريض وافتح ملفه الطبي")}`;}
  const {data:profile}=await window.db.from("profiles").select("role").eq("id",user.id).maybeSingle();
  if(profile?.role!=="admin"){return `<div class="notice">هذه الصفحة مخصصة للمدير فقط.</div>`;}
  return `
    ${heading("patients","ابحث باسم المريض أو رقم الهاتف")}
    <section class="panel">
      <label class="field-label" for="patientSearch">بحث عن مريض</label>
      <input id="patientSearch" class="search-input" placeholder="اكتب الاسم أو رقم الهاتف..." autocomplete="off">
      <div id="patientResults" class="patient-results"><div class="empty-state">اكتب اسم المريض أو رقم هاتفه لبدء البحث.</div></div>
    </section>
    <section id="patientRecord" class="record-area"></section>`;
}
async function searchPatients(){
  const q=document.getElementById("patientSearch")?.value.trim();
  const out=document.getElementById("patientResults"); if(!out)return;
  if(!q){out.innerHTML='<div class="empty-state">اكتب اسم المريض أو رقم هاتفه.</div>';return;}
  out.innerHTML='<div class="empty-state">جارٍ البحث...</div>';
  const {data,error}=await window.db.from("profiles").select("id,first_name,last_name,phone").eq("role","patient").or(`first_name.ilike.%${q}%,last_name.ilike.%${q}%,phone.ilike.%${q}%`).order("first_name").limit(30);
  if(error){out.innerHTML='<div class="empty-state">تعذر البحث: '+escapeHtml(error.message)+'</div>';return;}
  if(!data?.length){out.innerHTML='<div class="empty-state">لا توجد نتائج مطابقة.</div>';return;}
  out.innerHTML=data.map(p=>`<button class="patient-result" onclick="openPatientRecord('${p.id}')"><span class="person-badge">${escapeHtml((p.first_name||"?")[0])}</span><span><strong>${escapeHtml((p.first_name||"")+" "+(p.last_name||""))}</strong><small>${escapeHtml(p.phone||"لا يوجد رقم هاتف")}</small></span><b>فتح الملف ←</b></button>`).join("");
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function openPatientRecord(id){
  const area=document.getElementById("patientRecord"); if(!area)return;
  area.innerHTML='<div class="empty-state">جارٍ تحميل الملف الطبي...</div>';
  const [{data:p,error:pe},{data:visits,error:ve}]=await Promise.all([
    window.db.from("profiles").select("id,first_name,last_name,phone").eq("id",id).single(),
    window.db.from("visit_notes").select("id,doctor_id,diagnosis,notes,treatment_plan,tooth_chart,created_at").eq("patient_id",id).order("created_at",{ascending:false})
  ]);
  if(pe||ve){area.innerHTML='<div class="notice">تعذر تحميل الملف الطبي. '+escapeHtml(pe?.message||ve?.message)+'</div>';return;}
  const doctors=await window.db.from("doctors").select("id,name").order("sort");
  const doctorOptions=(doctors.data||[]).map(d=>`<option value="${d.id}">${escapeHtml(d.name)}</option>`).join("");
  area.innerHTML=`
    <section class="panel patient-profile">
      <div><span class="eyebrow">الملف الطبي للمريض</span><h2>${escapeHtml(p.first_name+" "+p.last_name)}</h2><p>${escapeHtml(p.phone||"لا يوجد رقم هاتف")}</p></div>
      <span class="record-count">${visits.length} زيارة محفوظة</span>
    </section>
    <section class="panel" style="margin-top:16px">
      <div class="panel-title"><h3>إضافة زيارة جديدة</h3><span class="eyebrow">سيتم حفظها كسجل مستقل</span></div>
      <form id="newVisitForm" class="visit-form" onsubmit="savePatientVisit(event,'${id}')">
        <label>الطبيب المسؤول<select name="doctor_id" required><option value="">اختر الطبيب</option>${doctorOptions}</select></label>
        <label>التشخيص<input name="diagnosis" required placeholder="التشخيص الطبي"></label>
        <label>الملاحظات الطبية<textarea name="notes" required rows="3" placeholder="تفاصيل الفحص والإجراء..."></textarea></label>
        <label>خطة العلاج<textarea name="treatment_plan" rows="2" placeholder="خطة العلاج والمتابعة"></textarea></label>
        <div class="chart-title">مخطط الأسنان — اختر الأسنان المعنية</div>
        <div class="tooth-grid" id="toothGrid">${Array.from({length:32},(_,i)=>{const n=i<16?18-i: i<32?31-(i-16):i+1;return `<label class="tooth"><input type="checkbox" value="${n}"><span>${n}</span></label>`;}).join("")}</div>
        <button class="primary-btn" type="submit">حفظ الزيارة</button>
      </form>
    </section>
    <section class="panel" style="margin-top:16px"><div class="panel-title"><h3>تاريخ الزيارات</h3><span class="eyebrow">الأحدث أولًا</span></div>
    ${visits.length?visits.map(v=>`<article class="visit-entry"><div class="visit-date">${new Date(v.created_at).toLocaleString("ar-DZ")}</div><h4>${escapeHtml(v.diagnosis||"دون تشخيص")}</h4><p>${escapeHtml(v.notes||"")}</p>${v.treatment_plan?`<small>خطة العلاج: ${escapeHtml(v.treatment_plan)}</small>`:""}<div class="visit-teeth">الأسنان المحددة: ${escapeHtml((v.tooth_chart?.teeth||[]).join("، ")||"لا توجد")}</div></article>`).join(""):'<div class="empty-state">لا توجد زيارات مسجلة لهذا المريض بعد.</div>'}
    </section>`;
}
async function savePatientVisit(event,patientId){
  event.preventDefault();
  const form=event.currentTarget,fd=new FormData(form);
  const teeth=[...document.querySelectorAll("#toothGrid input:checked")].map(x=>Number(x.value));
  const {data:{user}}=await window.db.auth.getUser();
  const {data:profile}=await window.db.from("profiles").select("role").eq("id",user?.id).maybeSingle();
  if(profile?.role!=="admin"){toast("غير مسموح: هذه العملية للمدير فقط");return;}
  const payload={patient_id:patientId,doctor_id:fd.get("doctor_id"),diagnosis:fd.get("diagnosis"),notes:fd.get("notes"),treatment_plan:fd.get("treatment_plan"),tooth_chart:{teeth}};
  const {error}=await window.db.from("visit_notes").insert(payload);
  if(error){toast("تعذر حفظ الزيارة: "+error.message);return;}
  toast("تم حفظ الزيارة بنجاح");
  await openPatientRecord(patientId);
}

let authChecked=false,activeUser=null;
function loginPage(message=""){
  document.body.classList.add("auth-mode");
  content.innerHTML=`<div class="login-wrap"><section class="login-card">
    <img src="Logo%20de%20clinique%20dentaire%20Benaissa.png" alt="BENAISSA Dental Clinic" class="login-logo">
    <h1>تسجيل دخول المدير</h1><p>أدخل بيانات حساب الإدارة للوصول إلى نظام العيادة.</p>
    ${message?`<div class="notice login-notice">${escapeHtml(message)}</div>`:""}
    <form id="loginForm" class="login-form">
      <label>البريد الإلكتروني<input name="email" type="email" autocomplete="username" required placeholder="admin@example.com"></label>
      <label>كلمة المرور<input name="password" type="password" autocomplete="current-password" required placeholder="••••••••"></label>
      <button class="primary-btn" type="submit">دخول آمن</button>
    </form><small>الدخول متاح للحسابات التي تحمل صلاحية المدير فقط.</small>
  </section></div>`;
  document.getElementById("loginForm").addEventListener("submit",loginAdmin);
}
async function loginAdmin(e){
  e.preventDefault();const form=e.currentTarget;const fd=new FormData(form);
  const button=form.querySelector("button");button.disabled=true;button.textContent="جارٍ التحقق...";
  const {data,error}=await window.db.auth.signInWithPassword({email:fd.get("email"),password:fd.get("password")});
  if(error){button.disabled=false;button.textContent="دخول آمن";loginPage("بيانات الدخول غير صحيحة أو تعذر الاتصال.");return;}
  const {data:profile,error:profileError}=await window.db.from("profiles").select("role,first_name,last_name").eq("id",data.user.id).maybeSingle();
  if(profileError||profile?.role!=="admin"){
    await window.db.auth.signOut();loginPage("هذا الحساب لا يملك صلاحية المدير.");return;
  }
  activeUser=data.user;document.body.classList.remove("auth-mode");authChecked=true;renderNav();renderPage();addLogoutButton();
}
function addLogoutButton(){
  let b=document.getElementById("logoutButton");
  if(!b){b=document.createElement("button");b.id="logoutButton";b.className="language-button";b.textContent="خروج";b.title="تسجيل الخروج";document.querySelector(".top-actions").prepend(b);}
  b.onclick=async()=>{await window.db.auth.signOut();activeUser=null;loginPage();};
}
async function requireAdmin(){
  if(!window.db){loginPage("تعذر تهيئة الاتصال بقاعدة البيانات.");return false;}
  const {data:{user}}=await window.db.auth.getUser();
  if(!user){loginPage();return false;}
  const {data:profile,error}=await window.db.from("profiles").select("role").eq("id",user.id).maybeSingle();
  if(error||profile?.role!=="admin"){await window.db.auth.signOut();loginPage("يلزم حساب مدير صالح للدخول.");return false;}
  activeUser=user;document.body.classList.remove("auth-mode");addLogoutButton();return true;
}
function renderPage(){
  document.getElementById("pageName").textContent=english?names[current][1]:names[current][0];
  if(!activeUser){loginPage();return;}
  if(current==="patients"){content.innerHTML="";patientsPage().then(html=>{content.innerHTML=html;const s=document.getElementById("patientSearch");if(s)s.addEventListener("input",searchPatients);});return;}
  content.innerHTML=current==="dashboard"?dashboard():modulePage(current);
}
function go(id){current=id;renderNav();renderPage()}
function toast(msg){let t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
document.getElementById("menuToggle").onclick=()=>document.getElementById("sidebar").classList.toggle("open");
document.getElementById("langToggle").onclick=()=>{english=!english;document.documentElement.lang=english?"fr":"ar";document.documentElement.dir=english?"ltr":"rtl";document.getElementById("langToggle").textContent=english?"ع":"FR";renderNav();renderPage()};
document.getElementById("year").textContent=new Date().getFullYear();renderNav();
requireAdmin().then(ok=>{if(ok)renderPage();});