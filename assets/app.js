(function(){
const $=s=>document.querySelector(s);
const pagesPromise=fetch('pages.json').then(r=>r.json());
let pages=[], current='home', md=null, searchDocs=[];
const icons={home:'⌂',intro:'◈',install:'⚙',menu:'▦',checkup:'✚',reference:'⌘',legacy:'⇄',recovery:'◉',emergency:'⚠',disaster:'⌁',maintenance:'◷',troubleshooting:'⚒','error-catalog':'⚑',security:'♢','known-issues':'!',changelog:'↻',tests:'✓'};
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function route(){return (location.hash.replace(/^#\/?/,'').split('?')[0]||'home');}
function buildNav(){
 const nav=$('#sideNav'); nav.innerHTML='';
 const groups=[...new Set(pages.map(p=>p.group))];
 groups.forEach(g=>{
  const wrap=document.createElement('div');wrap.className='nav-group';
  const title=document.createElement('div');title.className='nav-group-title';title.textContent=g;wrap.appendChild(title);
  pages.filter(p=>p.group===g).forEach(p=>{
   const a=document.createElement('a');a.href='#/'+p.id;a.className='nav-item'+(p.id===current?' active':'');
   a.innerHTML='<span class="nav-icon">'+(icons[p.id]||'•')+'</span><span>'+esc(p.title)+'</span>';
   wrap.appendChild(a);
  });nav.appendChild(wrap);
 });
}
function makeToc(){
 const links=$('#tocLinks');links.innerHTML='';
 $('#article').querySelectorAll('h2,h3').forEach((h,i)=>{
  if(!h.id)h.id='section-'+i;
  const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;
  if(h.tagName==='H3')a.classList.add('sub');links.appendChild(a);
 });
}
function fixLinks(root){
 root.querySelectorAll('a[href]').forEach(a=>{
  const href=a.getAttribute('href')||'';
  if(href.startsWith('#/'))return;
  const m=href.match(/(?:^|\/)([A-Za-z0-9_-]+)\.md(?:#([A-Za-z0-9_-]+))?$/i);
  if(m){
   const file=m[1].toLowerCase();
   const map={'readme-fa':'intro','install-fa':'install','menu-fa':'menu','checkup-fa':'checkup','reference-fa':'reference','legacy_import_fa':'legacy','recovery-fa':'recovery','emergency_recovery_fa':'emergency','disaster_recovery_plan_fa':'disaster','preventive_maintenance_fa':'maintenance','troubleshooting_fa':'troubleshooting','error_catalog_fa':'error-catalog','security':'security','known_issues':'known-issues','changelog':'changelog','test_report':'tests'};
   if(map[file])a.setAttribute('href','#/'+map[file]+(m[2]?'?anchor='+m[2]:''));
  }
 });
}
async function render(){
 current=route(); let p=pages.find(x=>x.id===current); if(!p){current='home';p=pages[0];}
 buildNav();
 $('#breadcrumbs').innerHTML='مستندات <span>/</span> '+esc(p.title);
 $('#article').innerHTML='<div class="loading"><span class="spinner"></span> در حال بارگذاری…</div>';
 try{
  const res=await fetch(p.file); if(!res.ok)throw new Error('load failed');
  const raw=await res.text();
  const rendered=md?md.render(raw):'<pre>'+esc(raw)+'</pre>';
  $('#article').innerHTML=rendered; fixLinks($('#article')); makeToc();
  document.title=p.title+' | مستندات V2Gaf';
  const idx=pages.findIndex(x=>x.id===current), prev=pages[idx-1], next=pages[idx+1];
  $('#pageNav').innerHTML=(prev?'<a href="#/'+prev.id+'"><small>صفحه قبلی</small>← '+esc(prev.title)+'</a>':'<span></span>')+(next?'<a href="#/'+next.id+'" style="text-align:left"><small>صفحه بعدی</small>'+esc(next.title)+' →</a>':'');
  if(location.hash.includes('?anchor=')){const an=decodeURIComponent(location.hash.split('?anchor=')[1]);setTimeout(()=>document.getElementById(an)?.scrollIntoView(),50);}
  else window.scrollTo({top:0,behavior:'instant'});
 }catch(e){$('#article').innerHTML='<h1>بارگذاری انجام نشد</h1><p>فایل مستندات پیدا نشد. مطمئن شوید پوشهٔ content کنار سایت قرار دارد.</p>';}
}
async function initSearch(){
 searchDocs=await Promise.all(pages.map(async p=>({page:p,text:await fetch(p.file).then(r=>r.text()).catch(()=> '')})));
}
function search(q,target){
 const box=$(target);if(!q.trim()){box.innerHTML='<p class="muted">برای جست‌وجو شروع به تایپ کنید.</p>';return;}
 const terms=q.toLowerCase().split(/\s+/).filter(Boolean);
 const results=searchDocs.map(d=>{
  const text=d.text.toLowerCase();let score=terms.reduce((s,t)=>s+(text.includes(t)?1:0),0);
  const title=d.page.title.toLowerCase();score+=terms.reduce((s,t)=>s+(title.includes(t)?3:0),0);
  const pos=text.indexOf(terms[0]);const excerpt=pos>=0?d.text.slice(Math.max(0,pos-80),pos+180).replace(/[#*`>\n]/g,' '):'';
  return {...d,score,excerpt};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,12);
 box.innerHTML=results.length?results.map(r=>'<a class="result" href="#/'+r.page.id+'"><b>'+esc(r.page.title)+'</b><small>'+esc(r.excerpt.slice(0,190))+'</small></a>').join(''):'<p class="muted">نتیجه‌ای پیدا نشد.</p>';
}
function openSearch(){ $('#searchOverlay').hidden=false;$('#modalSearch').focus();}
function closeSearch(){ $('#searchOverlay').hidden=true;}
(async function start(){
 try{pages=await pagesPromise;}catch(e){return;}
 if(window.markdownit){md=window.markdownit({html:false,linkify:true,typographer:true,breaks:false});}
 buildNav();await render();initSearch();
 $('#menuToggle').addEventListener('click',()=>{$('#sidebar').classList.add('open');$('#scrim').classList.add('show');});
 $('#scrim').addEventListener('click',()=>{$('#sidebar').classList.remove('open');$('#scrim').classList.remove('show');});
 $('#sideNav').addEventListener('click',e=>{if(e.target.closest('a')){$('#sidebar').classList.remove('open');$('#scrim').classList.remove('show');}});
 $('#themeToggle').addEventListener('click',()=>{const d=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=d?'dark':'light';});
 $('#searchInput').addEventListener('focus',openSearch);
 $('#modalSearch').addEventListener('input',e=>search(e.target.value,'#searchResults'));
 $('#closeSearch').addEventListener('click',closeSearch);
 $('#searchOverlay').addEventListener('click',e=>{if(e.target.id==='searchOverlay')closeSearch();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSearch();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}});
 window.addEventListener('hashchange',render);
})();
})();