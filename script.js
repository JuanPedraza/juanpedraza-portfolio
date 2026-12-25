/* i18n ES/EN — español por defecto, inglés opcional */
document.documentElement.classList.add('js');
const I18N = {
  en: {
    "nav.perfil":"About","nav.habilidades":"Skills","nav.experiencia":"Experience","nav.proyectos":"Projects","nav.contacto":"Contact","nav.cv":"Download CV",
    "hero.sub":"Systems Engineer · IT Support Analyst","hero.tag":"More than five years as an advanced IT support analyst, improving the internal and external customer experience and leveraging technology tools such as Excel and Google Sheets for data analysis and decision-making.","hero.cv":"Download CV","hero.exp":"View experience",
    "m1.l":"Years of experience","m1.s":"IT support, networks and data analysis","m2.l":"Companies","m2.s":"where I have built my experience","m3.l":"Tools & technologies","m3.s":"operations, data and cloud","m4.l":"Training courses","m4.s":"data analysis, Excel and Python",
    "perfil.t":"Professional Profile",
    "perfil.p1":"Systems Engineer and Technologist in Systems and Software with more than <strong>5 years of experience</strong> in advanced IT support, infrastructure administration, incident management and networks, focused on strict SLA compliance.",
    "perfil.p2":"Strong technical foundations in cloud computing with instance and IAM management on <strong>AWS</strong>, read-only Active Directory handling and VPN. Practical skills in automation, creating .bat files for repetitive or high-volume data processes, and using <strong>Python</strong> to optimize data analysis, focused on solving complex problems, optimizing processes and business continuity.",
    "hab.t":"Technical Skills","hab.s":"Strengths organized around operations, data and continuous improvement",
    "hab1.t":"Infrastructure & Networks","hab1.p":"Active Directory (read-only), VPN, infrastructure monitoring, Service Desk, L1/L2 and advanced support, SLA management.",
    "hab2.t":"Analysis & Data","hab2.p":"Data analysis, KPIs (SLA, productivity, quality), advanced Microsoft Excel, data modeling, technical reporting.",
    "hab3.t":"Automation","hab3.p":"Python (automation and Pandas), Git, GitHub, report generation and process improvement.",
    "hab4.t":"Cloud & Platforms","hab4.p":"AWS fundamentals (EC2 instances, IAM), Microsoft 365, knowledge bases.",
    "proj.t":"Projects","proj.s":"Personal projects available on GitHub","proj1.p":"Full-stack web application to register and analyze utility bills: FastAPI backend with SQLAlchemy and JWT authentication; Angular frontend with Bulma and Plotly.js charts.","proj2.p":"Complete CRUD system on SQLite from Python: create, read, update and delete records with basic business logic.","proj3.p":"Web layout of a personal portfolio: semantic structure in HTML, CSS styling and responsive design for different screens.","proj.link":"View repository","proj.more":"View all repositories on GitHub","exp.t":"Professional Experience","exp.s":"Companies where I have built my IT career",
    "edu.t":"Education","edu.s":"Academic and complementary training",
    "edu1.a":"Systems Engineering","edu1.b":"Studies completed · degree pending graduation process",
    "edu2.a":"Technician & Technologist in Systems and Software","edu2.b":"Double degree · propaedeutic cycle completed",
    "edu3.t":"Complementary training",
    "con.t":"Let's talk?","con.s":"Connect with me through my professional networks","con.btn":"Open profile","con.c1":"Designed and published by","con.c2":"All rights reserved"
  }
};
function setLang(l){
  document.documentElement.lang = l;
  try{ localStorage.setItem('lang', l); }catch(e){}
  document.getElementById('btn-es').classList.toggle('active', l==='es');
  document.getElementById('btn-en').classList.toggle('active', l==='en');
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k = el.getAttribute('data-i18n');
    if (l==='en' && I18N.en[k]) el.textContent = I18N.en[k];
    else el.textContent = el.getAttribute('data-es') || el.textContent;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{
    const k = el.getAttribute('data-i18n-html');
    if (l==='en' && I18N.en[k]) el.innerHTML = I18N.en[k];
    else el.innerHTML = el.getAttribute('data-es-html') || el.innerHTML;
  });
}
/* Guardar texto original ES */
document.querySelectorAll('[data-i18n]').forEach(el=>el.setAttribute('data-es', el.textContent));
document.querySelectorAll('[data-i18n-html]').forEach(el=>el.setAttribute('data-es-html', el.innerHTML));

/* Reveal on scroll */
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* Contadores animados de la banda de stats */
const nums = document.querySelectorAll('.cnt');
if (nums.length){
  const animate = el => {
    const end = +el.dataset.count, dur = 1200, t0 = performance.now();
    const step = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const co = new IntersectionObserver(es=>es.forEach(e=>{
    if (e.isIntersecting){
      reduced ? e.target.textContent = e.target.dataset.count : animate(e.target);
      co.unobserve(e.target);
    }
  }),{threshold:.4});
  nums.forEach(el=>co.observe(el));
}

/* Restaurar idioma guardado */
try{ if (localStorage.getItem('lang') === 'en') setLang('en'); }catch(e){}

/* Menú móvil */
const burger = document.getElementById('burger');
const mmenu = document.getElementById('mmenu');
if (burger && mmenu){
  burger.addEventListener('click', () => {
    const open = mmenu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  mmenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mmenu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
}
