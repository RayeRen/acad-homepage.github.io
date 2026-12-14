'use strict';
const $ = id => document.getElementById(id);
let zh = false;
try { zh = localStorage.getItem('wr-lang') === 'zh'; } catch {}
const tr = (en,cn) => zh ? cn : en;
const esc = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const slot = (button, text) => button.querySelector('span').textContent = text;
const expanded = button => button.getAttribute('aria-expanded') === 'true';
const setOpen = (button,value) => button.setAttribute('aria-expanded',String(value));
const headers = Array.from(document.querySelectorAll('[data-zh]'));
headers.forEach(e => e.dataset.en = e.innerHTML);

function showNews(){
 const button = $('news-button'), all = expanded(button);
 slot(button,all?tr('Show less','收起'):tr('All news','全部动态'));
 $('news-list').innerHTML = updates.slice(0,all ? updates.length : 4).map(([date,en,cn,url])=>{
  const [y,m] = date.split('-');
  const time = zh ? y+'.'+m : 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[Number(m)-1]+' '+y;
  const body = esc(tr(en,cn)).replace(/\*([^*]+)\*/g,'<strong>$1</strong>');
  return '<li><time datetime="'+date+'">'+time+'</time><div>'+(url?'<a href="'+esc(url)+'">'+body+'</a>':body)+'</div></li>';
 }).join('');
}

function showRows(id,items,n,label) {
 const button=$(id+'-button'), all=expanded(button);
 slot(button,all?tr('Show less','收起'):label);
 $(id+'-list').innerHTML=items.slice(0,all?items.length:n).map(([year,en,cn,funder,funderCN])=>{
  const name=esc(tr(en,cn));
  const text=funder ? '<strong>'+name+'</strong><small>'+esc(tr(funder,funderCN))+tr(' · Principal investigator',' · 主持')+'</small>':name;
  return '<li><time>'+esc(year)+'</time><div>'+text+'</div></li>';
 }).join('');
}
const showProjects=()=>showRows('project',projects,3,tr('All projects','全部项目'));
const showHonors=()=>showRows('honor',honors,5,tr('All honors','全部荣誉'));

const areas = [
 {key:'A',image:'signal',name:['Visual Restoration & Semantic Communication','视觉复原与语义通信'],short:['Restoration & communication','视觉复原与语义通信'],purpose:['Recover signals','恢复有效信号'],topics:['Signal separation, image and video restoration, compression and transmission','信号分离、图像与视频复原、压缩与传输']},
 {key:'B',image:'alignment',name:['Multimodal Learning & Retrieval','多模态学习与检索'],short:['Multimodal learning','多模态学习与检索'],purpose:['Align meaning','对齐跨模态语义'],topics:['Image–text retrieval, audio–visual learning and video understanding','图文检索、视听联合学习、视频理解']},
 {key:'C',image:'action',name:['3D Vision & Embodied Intelligence','三维视觉与具身智能'],short:['3D vision & embodied AI','三维视觉与具身智能'],purpose:['Guide actions','感知空间并指导行动'],topics:['Text–3D retrieval, 3D reconstruction, scene generation and robot manipulation','文本–三维检索、三维重建、场景生成、机器人操作']}
];
const roleLabels={
 first:['First author','第一作者'],equal:['Co-first author','共同第一作者'],
 corresponding:['Corresponding author','通信作者'],other:['Co-author','合作作者']
};
function roles(p){
 const names=p.authors.split(/,\s*/);
 const i=names.findIndex(n=>/^(Wenrui Li|李文瑞|W\. Li)[*#]*$/.test(n));
 if(i<0) return [];
 const labels=[];
 if(names[i].includes('*'))labels.push('equal');
 else if(i===0)labels.push('first');
 if(names[i].includes('#'))labels.push('corresponding');
 return labels.length ? labels : ['other'];
}
const groupOpen=new Set();
const field=$('field'), role=$('author-role'), year=$('year'), query=$('query');
function addOptions(select,values){
 const selected=select.value;
 select.replaceChildren(...values.map(([value,label])=>new Option(label,value)));
 select.value=selected;
}
function showRoad(){
 addOptions(field,[['',tr('All areas','全部方向')],...areas.map(a=>[a.key,tr(...a.short)])]);
 addOptions(role,[['',tr('All roles','全部身份')],...Object.entries(roleLabels).map(([k,l])=>[k,tr(...l)])]);
 $('road').innerHTML=areas.map(a=>{
  const n=papers.filter(p=>p.ref[0]===a.key).length;
  return '<button class="stage" data-field="'+a.key+'" aria-controls="paper-list">'+
   '<img alt="" width="260" height="126" src="figures/'+a.image+'.svg">'+
   '<span class="step">'+tr(...a.purpose)+'</span><strong>'+tr(...a.name)+'</strong>'+
   '<span class="subjects">'+(zh?a.topics[1].split('、').map(v=>'<span>'+v+'</span>').join('、'):a.topics[0])+'</span><span class="explore">'+tr('View '+n+' papers','查看 '+n+' 篇论文')+'</span></button>';
 }).join('');
}
function paperCard(p) {
 const title=esc(p.title);
 const scholar='https://scholar.google.com/scholar?q='+encodeURIComponent('"'+p.title+'"');
 const pdf=p.arxiv?'https://arxiv.org/pdf/'+p.arxiv:'';
 const doi=p.doi?'https://doi.org/'+p.doi:'';
 const authors=esc(p.authors).replace(/Wenrui Li|W\. Li\b|李文瑞/g,'<strong>$&</strong>').replace(/([#*])/g,'<sup>$1</sup>');
 const thumb=p.figure ? '<button class="thumb" data-paper="'+p.id+'" aria-label="'+tr('Enlarge figure for ','放大论文插图 ')+title+'"><img loading="lazy" src="figures/'+p.figure+'.webp" alt="'+title+'"></button>':'';
 const refs=[[pdf,'PDF'],[doi,'DOI'],[p.code,tr('Code','代码')],[p.project,tr('Project page','项目主页')],[!pdf&&!doi&&scholar,tr('Search on Scholar','谷歌学术检索')]];
 const links=refs.filter(r=>r[0]).map(([url,word])=>'<a href="'+esc(url)+'">'+word+'</a>').join('');
 const badge=roles(p).map(r=>'<span class="badge '+r+'">'+tr(...roleLabels[r])+'</span>').join('');
 return '<article id="'+p.ref+'"><span class="number">'+p.ref+'</span><div class="citation"><div class="meta">'+
 esc(p.venue)+' '+p.year+(p.oral?' · '+tr('Oral','口头报告'):'')+badge+'</div><h4><a href="'+esc(doi||pdf||scholar)+'">'+
 title+'</a></h4><p>'+authors+'</p><div class="links">'+links+'</div></div>'+thumb+'</article>';
}
function showPapers(){
 const words=query.value.toLowerCase().trim().split(/\s+/);
 const active=Boolean(field.value||year.value||role.value||query.value.trim());
 const button=$('paper-button'), all=groupOpen.size===areas.length;
 setOpen(button,all);
 button.hidden=active;
 $('reset').hidden=!active;
 slot(button,all?tr('Show highlights','仅看代表作'):tr('Expand all','展开全部'));
 const results=papers.filter(p=>{
  const info=[p.ref,p.venue,p.authors,p.title,p.year,p.oral?'oral':''].join(' ').toLowerCase();
  return (!year.value || String(p.year)===year.value) && (!field.value||field.value===p.ref[0]) &&
   (!role.value||roles(p).includes(role.value)) && words.every(w=>info.includes(w));
 });
 const groups=areas.map(a=>{
  const list=results.filter(p=>p.ref[0]===a.key);
  if(!list.length) return '';
  const open=active||groupOpen.has(a.key);
  const show=open?list:list.slice(0,3);
  const label=open?tr('Show less','收起'):tr('All '+list.length+' papers','全部 '+list.length+' 篇');
  const toggle=active||list.length<=3?'':'<button class="toggle" data-group="'+a.key+'" aria-controls="papers-'+a.key+'" aria-expanded="'+open+'">'+label+'<svg><use href="#chev"/></svg></button>';
  return '<div class="group" data-field="'+a.key+'"><div class="group-title"><h3><span>'+a.key+'</span>'+tr(...a.name)+'</h3>'+toggle+'</div>'+
   '<div id="papers-'+a.key+'">'+show.map(paperCard).join('')+'</div></div>';
 });
 $('count').textContent=active?tr(results.length+' of '+papers.length+' papers',results.length+' / '+papers.length+' 篇论文'):tr(papers.length+' papers in 3 areas','共 '+papers.length+' 篇，分为 3 个方向');
 $('paper-list').innerHTML=groups.join('')||'<p class="empty">'+tr('No matches. Try another filter or reset your search.','暂无匹配结果，请更换筛选条件或重置。')+'</p>';
}
function resetFilters(key=''){
 query.value=year.value=role.value='';
 field.value=key;
 groupOpen.clear();
 showPapers();
}
$('reset').onclick=()=>resetFilters();
$('road').onclick=e=>{
 const selected=e.target.closest('[data-field]');
 if(!selected)return;
 resetFilters(selected.dataset.field);
 $('publications').scrollIntoView();
 field.focus({preventScroll:true});
};
$('paper-button').onclick=()=>{
 if(groupOpen.size===areas.length)groupOpen.clear();
 else areas.forEach(a=>groupOpen.add(a.key));
 showPapers();
};
$('paper-list').addEventListener('click',e=>{
 const group=e.target.closest('[data-group]');
 if(!group)return;
 const k=group.dataset.group,top=group.getBoundingClientRect().top;
 if(groupOpen.has(k))groupOpen.delete(k);
 else groupOpen.add(k);
 showPapers();
 const next=document.querySelector('[data-group="'+k+'"]');
 next.focus({preventScroll:true});
 window.scrollBy({top:next.getBoundingClientRect().top-top,behavior:'instant'});
});
role.onchange=field.onchange=showPapers;
$('guidance').onclick=()=>{
 const b=$('guidance');
 setOpen(b,!expanded(b));
 $('policies').hidden=!expanded(b);
 if(expanded(b))$('policies').scrollIntoView({block:'nearest'});
};
$('nav').querySelector('a[href="#join"]').onclick=()=>{
 setOpen($('guidance'),true);
 $('policies').hidden=false;
};
function render(){
 document.documentElement.lang=tr('en','zh-CN');
 headers.forEach(e=>e.innerHTML=tr(e.dataset.en,e.dataset.zh));
 $('query').placeholder=tr('Title, author or venue','标题、作者、期刊或会议');
 $('year').options[0].textContent=tr('All years','全部年份');
 showNews();showRoad();showPapers();showProjects();showHonors();
}
$('year').add(new Option('All years',''));
Array.from(new Set(papers.map(p=>p.year))).sort((a,b)=>b-a).forEach(y=>$('year').add(new Option(y,y)));
$('year').onchange=showPapers;
$('query').oninput=showPapers;
for (const [name,fn] of Object.entries({news:showNews,project:showProjects,honor:showHonors})){
 const button=$(name+'-button');
 button.onclick=()=>{
  setOpen(button,!expanded(button));
  fn();
  const section=button.closest('section');
  if(section.getBoundingClientRect().top<70) section.scrollIntoView();
 };
}
$('language').onclick=()=>{
 zh=!zh;
 try {localStorage.setItem('wr-lang',tr('en','zh'));}catch{}
 render();
};
function openDialog(el) {el.showModal();el.scrollTop=0}
$('paper-list').onclick=(ev)=>{
 const b=ev.target.closest('.thumb');
 if(!b)return;
 const img=$('figure').querySelector('img');
 img.src=b.firstChild.src;
 img.alt=$('caption').textContent=b.firstChild.alt;
 openDialog($('figure'));
};
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{
  const r=d.getBoundingClientRect();
  if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
 });
});
function menu(on){ $('nav').classList.toggle('open',on);setOpen($('menu'),on); }
$('menu').onclick=()=>menu(!expanded($('menu')));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')) menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded($('menu'))){menu(false);$('menu').focus()}});
const anchors=Array.from($('nav').querySelectorAll('a'));
function highlight(){
 const last=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
 const active=last?anchors.at(-1):anchors.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<155).at(-1)||anchors[0];
 anchors.forEach(a=>{if(a===active) a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',highlight,{passive:true});
render(); highlight();
const legacy={'about-me':'about','-news':'news','-publications':'publications','-publications-corresponding-authorequal-contribution':'publications','-honors-and-awards':'honors','-selected-honors-and-awards':'honors','-projects':'projects','-educations':'biography','-internships':'biography'};
const target=legacy[location.hash.slice(1)];
if(target)$(target).scrollIntoView();

// A projected point grid. Render only when its bounding box changes.
function drawSurface(){
 const canvas=$('wave'),g=canvas.getContext('2d');
 const w=canvas.clientWidth,h=canvas.clientHeight;
 const scale=Math.min(devicePixelRatio||1,2.5);
 canvas.width=w*scale;canvas.height=h*scale;
 g.scale(scale,scale);
 const mobile=w<=760;
 const cols=Math.floor(w/5.2),rows=70;
 const bell=(x,center,width)=>Math.exp(-Math.pow((x-center)/width,2));
 const gradient=g.createLinearGradient(0,0,w,0);
 [[0,.4],[.15,.11],[.33,.08],[.53,.26],[.71,.65],[.9,.58],[1,.86]].forEach(([x,a])=>gradient.addColorStop(x,'rgba(45,126,221,'+a+')'));
 g.fillStyle=gradient;
 for(let row=0;row<rows;row++){
  const z=row/(rows-1);
  g.globalAlpha=(.46+.45*z)*Math.min(1,(1-z)*7);
  g.beginPath();
  for(let col=-1;col<=cols+1;col++){
   const x=(col+0.45*Math.sin(7*z)+2.6*z)/cols;
   const t=x+.16*z;
   const left=.155*bell(x,-.045+.21*z,.12+.05*z);
   const middle=.305*bell(t,.78,.135);
   const right=.68*bell(x,1.02+.06*Math.sin(z*5)-.14*z,.14+.03*z);
   const y=h*(.938+z*.39-(left+middle+right+.065*Math.sin(12*t+3*z))*(mobile ? .22 : 1));
   const r=(.93+z*.52)*(mobile ? .78 : 1);
   g.moveTo(w*x+r,y);g.arc(w*x,y,r,0,Math.PI*2);
  }
  g.fill();
 }
}
new ResizeObserver(drawSurface).observe($('about'));
