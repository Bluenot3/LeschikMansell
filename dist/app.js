
const $=s=>document.querySelector(s),main=$('#main'),dlg=$('#panel'),scrollBox=$('#scroll');
const paths={
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7', close:'M6 6l12 12M18 6L6 18',date:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18',pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12M15 10a3 3 0 1 0-6 0a3 3 0 1 0 6 0',mail:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M2 7l10 7L22 7',book:'M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',zoom:'M16 16l6 6M18 10a8 8 0 1 1-16 0a8 8 0 1 1 16 0M6 10h8m-4-4v8',min:'M5 12h14',plus:'M5 12h14m-7-7v14',branch:'M10 3h4v4h-4zM12 7v5M5 16v-4h14v4M3 16h4v4H3zm14 0h4v4h-4z',doc:'M5 2h10l5 5v15H5zM14 2v6h6M9 12h7m-7 4h7',print:'M6 9V3h12v6M6 18H2v-8h20v8h-4M6 14h12v8H6z',search:'M16 16l5 5M18 10a8 8 0 1 1-16 0a8 8 0 1 1 16 0',out:'M7 17L18 6M7 6h11v11',play:'M6 3l14 9-14 9Z',pause:'M8 5v14M16 5v14'
};
const ico=k=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const src=f=>window.embedded?.[f]||'assets/'+f;
const img=(i,cl='')=>`<img class="${cl}" ${cl==='tileImg'?'loading="lazy"':''} decoding="async" src="${src(records[i].scan)}" alt="${records[i].title}">`;
const act=(op,key='')=>`data-action="${op}" data-key="${key}"`;
const ctrl=(op,k,label,ic,cl='round')=>`<button class="${cl}" ${act(op,k)} aria-label="${label}" title="${label}">${ico(ic)}</button>`;
const strip=s=>s.replace(/[’'\\-]/g,'').toLowerCase();
const zenMark=$('.zen').outerHTML;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let quiet=false;try{quiet=localStorage.getItem('leschik:still')==='1'}catch{}
function motionOn(){return !quiet&&!reduce.matches}
const studioFooter=()=>`<div class="studio">
 <div class="maker">${zenMark}<span>ZEN AI Co.</span></div>
 <div class="destinations"><a href="https://zenai.world" target="_blank" rel="noopener noreferrer">zenai.world</a><a href="https://arsenal.world" target="_blank" rel="noopener noreferrer">arsenal.world</a></div>
 </div>`;
$('#imprint').innerHTML=studioFooter();
$('#imprint .maker').insertAdjacentHTML('afterend',`<button id="motion" hidden data-action="motion"></button>`);
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus()};
const restoreFocus=(a,k)=>document.querySelector(`[data-action="${a}"][data-key="${k}"]`)?.focus({preventScroll:true});

let page='stories',index=0,stack=[],timer,filter='All',query='',branch='All',zoom=1,scansOnly=false;
$('#dedication').innerHTML=ico('mail')+'Mom & Dad';
function route(){
 Heritage.disconnect();stop();if(dlg.open)dlg.close();const [key,sub]=location.hash.slice(1).split('/');
 page=['tree','records','timeline'].includes(key)?key:'stories';
 if(page==='tree')branch=branches.includes(sub)?sub:'Together';
 if(page==='timeline')branch=Object.hasOwn(timeLines,sub)?sub:'All';
 if(page==='stories')index=Math.max(0,chapters.findIndex(c=>c.id===sub));
 if(key==='read'&&byId[sub])index=chapters.indexOf(byId[sub]);
 document.body.className=page;
 document.title=(page==='stories'?'The Leschik Family Archive · Mark & Nancy':({tree:'Family Tree',timeline:'Timeline',records:'Records'})[page]+' · The Leschik Family Archive');
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 window.scrollTo(0,0);
 if(page==='stories')album();else if(page==='tree')family();else if(page==='timeline')timeline();else library();
 if(key==='read'&&byId[sub])panel('story',sub);
}
function go(loc){if(location.hash==='#'+loc)route();else location.hash=loc}
// The album uses only archive scans, captioned contextual images and the existing typeset ad.
const plates={
 origins:['fowler','mary','art'], mansell:['ad','shop50','ad'], gilberton:['plane','les50','plane'],
 service:['widow','peter','peter'], lucy:['school','teacher','teacherDetail'], england:['stoke','apprentice','stoke'],
 june:['extract','school','extract'], trade:['painter','apprentice','painterStep'], jack:['ad','brothers','brothers'],
 les:['plane','les50Detail','les50Detail'], cross:['les50','les50Detail','les50'], oldest:['fowler','marys','marys'],
 shel:['row','marys','row'], bend:['town','census','town'], will:['houses','mary','houses'], frank:['ship','les50Detail','ship'],
 alice:['fowler','mary','mary'], kin:['mary','thomas','thomas'], mark:['mine','fowler','mine']
};
const captions={
 fowler:'Frackville, 1889',mary:'Mary Alice',brothers:'Jack Mansell',plane:'Mahanoy Plane',peter:'Peter Imschweiler',
 stoke:'Stoke Minster',ship:'Ulithi, 1944',mine:'Maple Hill mine',row:'Shenandoah',arrival:'Ellis Island',
 houses:'The coal region',town:'The coal landscape',thomas:'Thomas J. Bendrick',shop50:'Saint Clair, 1950',les50:'Gilberton, 1950',
 school:'Louisa at school',teacher:'Lucy Foster, 1910',apprentice:'Saint Clair, 1900',painter:'Albert, 1920',census:'Gilberton, 1900',
 marys:'Mary M. Shelcusky',widow:'Elizabeth’s notice',extract:'The Bendrik household',les50Detail:'Households 137 & 138'
};
const albumNumber=(i)=>String(i+1).padStart(2,'0');
const mono=line=>line.split(' ').filter(s=>!['Sr.','Jr.'].includes(s)).map(s=>s[0]);
const edgings=`<svg class="edging" viewBox="0 0 80 80" aria-hidden="true"><g stroke="currentColor" stroke-width=".9" fill="none"><path d="M3 74V3H74M8 38V8H38M13 13c18 0 10 23 33 6-15 1-21 16-33-6 0 18 23 10 6 33 1-15 16-21-6-33Z"/><path d="M9 57C6 27 34 8 57 9M23 37Q24 24 37 23"/><path d="M48 8l6-2 6 2-6 2zM8 48l-2 6 2 6 2-6z" fill="currentColor"/></g></svg>`;
const clasp=`<svg class="clip" viewBox="0 0 30 72" aria-hidden="true"><path d="M20 3C14-1 3 2 3 12V56a11.5 11.5 0 0 0 23 0V17a7 7 0 0 0-14 0v34" fill="none" stroke="#694721" stroke-width="4" stroke-linecap="round"/><path d="M20 3C14-1 3 2 3 12V56a11.5 11.5 0 0 0 23 0V17a7 7 0 0 0-14 0v34" fill="none" stroke="#edc57f" stroke-width="2.6" stroke-linecap="round"/><path d="M19 2C14 0 4 2 4 12V56M14 67Q24 66 26 57V17Q26 10 18 10M13 16v31" fill="none" stroke="#fff3c6" stroke-width="1.2"/></svg>`;
const pen=`<svg class="pen" viewBox="0 0 165 15" aria-hidden="true"><path d="M2 12Q70 1 147 5T88 9" stroke="currentColor" fill="none" stroke-linecap="round"/></svg>`;
function leaf(c,side){
 const k=plates[c.id][side==='left'?0:1],first=c.id==='origins';
 const action=first&&k==='mary'?act('story','alice'):act('photo',k);
 const ad=(op,key,cl)=>`<button class="advert ${cl}" ${act(op,key)} aria-label="Mansell’s Paint Store · 1946 advertisement reset in type">${paperAd()}</button>`;
 const style=k==='ad'?'advertPage':first&&k==='fowler'?'mapPage':['mary','thomas','brothers'].includes(k)?'portraitPage':['fowler','stoke','plane','ship','mine','row','arrival','houses','town'].includes(k)?'placePage':['les50Detail','extract','marys','peter','widow'].includes(k)?'indexPage':'scanPage';
 return `<div class="leaf ${side} ${style} k-${k}">${edgings.repeat(4)}
 ${k==='ad'?ad('record','annual','single'):`<button class="mount" ${action} aria-label="${first&&k==='mary'?'Read Mary Alice’s story':'Inspect '+records[k].title}">
 <span class="print">${img(k)}<i class="corner"></i><i class="corner"></i><i class="corner"></i><i class="corner"></i></span>
 ${style==='portraitPage'||style==='scanPage'?clasp:''}
 ${style==='mapPage'?'':`<span class="inscription">${captions[k]||records[k].title}${pen}</span>`}
 </button>`}
 ${style==='mapPage'?ad('story','mansell','tucked'):''}</div>`;
}
function turnTo(c,previous,dir){
 const book=$('#paper'),L=leaf(c,'left'),R=leaf(c,'right');
 const canTurn=previous&&c!==previous&&motionOn();
 const priorLeaves=Array.from(book.children).slice(0,2);
 book.innerHTML=L+R;
 if(!canTurn)return;
 // Roll one sheet about the binding. Both faces are printed so it never shows mirrored type.
 const side=dir>0?'right':'left';
 const under=document.createElement('div'),turn=document.createElement('div');
 under.className='stationary';turn.className='turn '+side;
 under.inert=turn.inert=true;
 under.setAttribute('aria-hidden','true');turn.setAttribute('aria-hidden','true');
 under.append(priorLeaves[dir>0?0:1]);
 turn.innerHTML=`<div class="face"></div><div class="face verso">${dir>0?L:R}</div>`;
 turn.firstElementChild.append(priorLeaves[dir>0?1:0]);
 book.append(under,turn);
 const easing='cubic-bezier(.32,.03,.16,1)';
 const flip=turn.animate([0, .52, 1].map((p,j)=>({transform:`translateZ(1px) rotateY(${-dir*p*180}deg) skewY(${j===1?-dir*3:0}deg)`})),{duration:930,easing});
 under.animate([{filter:'brightness(1)'},{filter:'brightness(.9)'},{filter:'brightness(.54)'}],{duration:930,easing,fill:'forwards'});
 flip.onfinish=()=>{turn.remove();under.remove()};
}
function album(){
 main.innerHTML=`<div class="home"><section id="stage" aria-label="Family album">
 <div id="storyIntro" aria-live="polite" aria-atomic="true"></div>
 <div class="desk"><div class="binder"><div class="binding"><div class="block left"></div><div class="block right"></div><i class="ribbon"></i><div id="paper"></div><i class="spine"></i><i class="lamp"></i></div></div></div>
 </section>
 <section class="albums" aria-label="Chapters"><div class="sectionrule"><h2>Explore the archive</h2><b id="position"></b><i></i>
 <button id="play" title="Start slideshow" ${act('play')}>${ico('play')} Slideshow</button><div class="steps">${ctrl('step',-1,'Previous chapter','left')}${ctrl('step',1,'Next chapter','right')}</div></div>
 <div id="thumbnails">${chapters.map((c,i)=>{const art=plates[c.id][2];return `<button class="sleeve s-${c.id}" ${act('select',i)} aria-label="${c.tab}">${art==='ad'?`<span class="typeset" aria-hidden="true">${paperAd()}</span>`:img(art,'tileImg')}<span class="cardtext"><span>${c.tab}</span></span><i>${ico('book')}</i></button>`}).join('')}</div></section></div>`;
 show(index,false);
 let touch;
 $('#stage').addEventListener('touchstart',e=>touch=e.touches.length===1?e.touches[0]:null,{passive:true});
 $('#stage').addEventListener('touchcancel',()=>touch=null,{passive:true});
 $('#stage').addEventListener('touchend',e=>{if(!touch)return;let dx=touch.clientX-e.changedTouches[0].clientX,dy=touch.clientY-e.changedTouches[0].clientY;touch=null;if(Math.abs(dx)>52&&Math.abs(dy)<Math.abs(dx)*.65){stop();show(index+Math.sign(dx))}},{passive:true});
}
function show(i,smooth=true){
 const old=chapters[index],dir=i>=index?1:-1;
 index=(i+chapters.length)%chapters.length;let c=chapters[index],cover=!index;
 if(smooth){try{history.replaceState(null,'',cover?'#stories':'#stories/'+c.id)}catch{}}
 $('#storyIntro').innerHTML=`<div class="intro ${cover?'titlepage':''}"><div class="eyebrow"><b></b>${c.label}</div>
 <h1 class="${!cover&&Math.max(c.first.length,c.last.length)>12?'long':''}">${c.first} <em>${c.last}</em></h1>
 <div class="meta"><span>${ico(cover?'branch':'date')}${c.date}</span><span>${ico('pin')}${c.place}</span></div><p>${c.summary}</p>
 <div class="actions"><button class="primary" ${act(cover?'tree':'story',c.id)}>${ico(cover?'branch':'book')}${c.button}</button>${cover?`<div class="shortcuts"><a href="#stories/gilberton">Mark’s side</a><span></span><a href="#stories/mansell">Nancy’s side</a></div>`:''}</div></div>`;
 turnTo(c,smooth&&old,dir);
 $('#position').textContent=albumNumber(index)+' / '+chapters.length;
 const stripEl=$('#thumbnails'),button=stripEl.children[index];
 [...stripEl.children].forEach((x,j)=>x.setAttribute('aria-pressed',index===j));
 stripEl.scrollTo({left:button.offsetLeft+button.offsetWidth/2-stripEl.clientWidth/2,behavior:smooth&&motionOn()?'smooth':'instant'});
}
function stop(){clearInterval(timer);timer=0;if($('#play')){$('#play').innerHTML=ico('play')+' Slideshow';$('#play').classList.remove('playing');$('#play').title='Start slideshow'}}

const heading=(a,b,detail)=>`<div class="pagehead"><div class="eyebrow"><b></b>${a}</div><h1>${b}</h1><p>${detail}</p></div>`;
const groups=(keys,state,operation)=>`<div class="groups">${keys.map(k=>`<button ${act(operation,k)} aria-pressed="${k===state}">${k}</button>`).join('')}</div>`;
const branches=Object.keys(Heritage.keys);
const timeLines={Leschik:['frank','les','gilberton','cross','mark'],Bendrick:['bend','will','kin','alice'],Shelcusky:['shel','will','alice'],Mansell:['mansell','england','trade','jack'],Foster:['lucy'],Imschweiler:['service']};
const bookfile=()=>window.embedded?'':`<a class="bookfile" href="Leschik-Mansell-Keepsake.pdf" target="_blank" rel="noopener">${ico('book')} Gift book · PDF</a>`;
const paperAd=()=>`<span class="storeAd"><span class="badgeYear">S T. &nbsp; C L A I R &emsp; • &emsp; P A.</span><strong>Mansell’s</strong><span class="nameShop">PAINT STORE</span><span class="addressLine">23 South Second Street</span><small>1946 annual · type reset</small></span>`;
const extraPlate=(id)=>{
 if(!id)return '';
 if(id==='annual')return `<button class="adPlate" ${act('record','annual')} aria-label="View source of the 1946 advertisement">${paperAd()}</button>`;
 let r=records[id];
 return `<button class="plate excerpt ${id}" ${act('photo',id)}>${img(id)}<span>${r.title}${ico('zoom')}</span></button>`;
};
const storyLinks={origins:['gilberton','mansell','june'],mansell:['lucy','trade','service','jack'],service:['mansell','england'],trade:['england','lucy'],jack:['mansell'],england:['trade','june'],lucy:['trade','mansell'],june:['bend','lucy','trade'],gilberton:['les','cross','frank'],frank:['gilberton','cross'],les:['gilberton','cross'],cross:['les','gilberton'],mark:['mansell','gilberton']};
function family(){Heritage.mount(branch)}
function timeline(){
 const visible=events.filter(([,id,h])=>branch==='All'||timeLines[branch]?.includes(id)||(branch==='Leschik'&&id==='origins')||(branch==='Imschweiler'&&h.includes('Janice'))||(branch==='Foster'&&h.includes('Lucy')));
 const eras=new Map();
 for(const e of visible){
   const yr=Number(e[0].match(/\d{4}/)?.[0]),era=yr<1900?'Before 1900':yr<1925?'1900 – 1924':yr<1950?'1925 – 1949':yr<2000?'1950 – 1999':'Since 2000';
   if(!eras.has(era))eras.set(era,[]);
   eras.get(era).push(e);
 }
 main.innerHTML=`<div class="section narrow">${heading('1838 – 2026','Family <em>Timeline</em>','The earliest entry is a lead from England. Choose a surname or open an event to see the record behind it.')}
 ${groups(['All',...Object.keys(timeLines)],branch,'time')}
 <div class="jump" aria-label="Time periods" role="group">${[...eras.keys()].map((era,j)=>`<button ${act('jump',j)}>${era}</button>`).join('')}</div>
 <div class="years">${[...eras].map(([era,list],j)=>`<section class="era" id="era${j}"><h2 tabindex="-1">${era}</h2>${list.map(([date,id,h,t,r])=>`<button class="event" ${act('record',r)}><time>${date}</time><span><strong>${h}</strong><small>${t}</small></span>${records[r].scan?img(r,'tileImg'):ico('doc')}</button>`).join('')}</section>`).join('')}</div></div>`;
 updateJump();
}
function updateJump(){
 if(page!=='timeline')return;
 const shown=[...document.querySelectorAll('.era')].filter(el=>el.getBoundingClientRect().top<window.innerHeight*.33);
 const active=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2?$('.years').children.length-1:Math.max(0,shown.length-1);
 const el=$('.jump').children[active];
 if(!el.hasAttribute('aria-current')){
  $('.jump [aria-current]')?.removeAttribute('aria-current');
  el.setAttribute('aria-current','true');
  $('.jump').scrollTo({left:el.offsetLeft+el.offsetWidth/2-$('.jump').clientWidth/2,behavior:motionOn()?'smooth':'instant'});
 }
}
window.addEventListener('scroll',updateJump,{passive:true});

const recButton=r=>`<button class="record" ${act('record',r.id)}><span class="tile">${r.scan?img(r.id,'tileImg'):ico(r.group===next?'search':'doc')}</span><span><small>${r.group}</small><strong>${r.title}</strong><small>${r.pub}</small></span>${ico('right')}</button>`;
function library(){
 main.innerHTML=`<div class="section">${heading('Evidence & provenance','Archive <em>Records</em>','Search by name, spelling, year or file number. Open an entry for the scan, its interpretation and the source links.')}
 <div class="search">${ico('search')}<input type="search" placeholder="Search the archive" aria-label="Search records" id="query"></div>${groups(['All',docs,idx,news,context,'Biographies',next],filter,'filter')}<div class="matches"><p id="count" aria-live="polite"></p><button class="scanOnly" ${act('scanOnly')} aria-pressed="${scansOnly}"><i></i> With images only</button></div><div id="list"></div><p class="fine">December 2026 edition · Some external indexes require an account. The research section lists unresolved identifications.</p></div>`;
 $('#query').value=query;$('#query').oninput=e=>{query=e.target.value;results()};results();
}
function results(){
 const items=[...new Set([records.les50,records.shop50,records.peter,records.stoke74,records.apprentice,records.school,records.teacher,records.census,...Object.values(records)])].filter(r=>(!scansOnly||r.scan)&&(filter==='All'||r.group===filter)&&strip(query).trim().split(/\s+/).every(t=>strip([r.title,r.pub,r.note,r.group].join(' ')).includes(t)));
 $('#count').textContent=items.length+' '+(items.length===1?'entry':'entries');
 $('#list').innerHTML=items.map(recButton).join('')||`<button class="secondary" ${act('reset')}>Clear search and filters</button>`;
}


function panel(type,id,restore=false){
 stop();if(!dlg.open){stack=[];dlg.showModal()}else if(stack.length&&!restore)stack.at(-1).y=scrollBox.scrollTop;
 if(!restore)stack.push({type,id,y:0});
 const c=byId[id],r=records[id];let h='';
 if(type==='relative')h=Heritage.person(id);
 else if(type==='flagGuide')h=Heritage.flagGuide();
 else if(type==='story'){
   let following=chapters[(chapters.indexOf(c)+1)%chapters.length];
   h=`<article><div class="eyebrow">${c.label}</div><h2 id="dialogtitle">${c.first} <em>${c.last}</em></h2><div class="meta"><span>${c.date}</span><span>${c.place}</span></div>
   <button class="plate ${id}" ${act('photo',c.img)}>${img(c.img)}<span>${c.caption} ${ico('zoom')}</span></button>
   ${c.sections.map(([t,p,detail])=>`<h3>${t}</h3><p>${p}</p>${extraPlate(detail)}`).join('')}
   ${storyLinks[id]?`<div class="related">${storyLinks[id].map(k=>`<button ${act('story',k)}>${byId[k].tab} ${ico('right')}</button>`).join('')}</div>`:''}
   <aside class="archiveNote"><h3>Archival note</h3><p>${c.archiveNote}</p></aside><h3>Supporting records</h3>${c.refs.map(x=>recButton(records[x])).join('')}
   <button class="primary" ${act('next',following.id)}>${ico('book')} Next · ${following.tab}</button></article>`;
 }else if(type==='record'){
   h=`<article><div class="eyebrow">${r.group}</div><h2 id="dialogtitle">${r.title}</h2><p class="credit">${r.pub}</p>
   ${r.scan?`<button class="plate ${r.id}" ${act('photo',r.id)}>${img(r.id)}<span>Inspect image ${ico('zoom')}</span></button>`:''}<p>${r.note}</p>
   ${r.partner?recButton(records[r.partner]):''}
   ${id==='annual'?`<div class="adPlate">${paperAd()}</div>`:''}
   ${id==='census'?`${recButton(records.extract)}<button class="secondary" ${act('story','bend')}>Read the household analysis</button>`:''}
   ${r.links.length?`<h3>Original sources</h3><div class="links">${r.links.map(([title,url])=>`<a href="${url}" target="_blank" rel="noreferrer">${title}${ico('out')}</a>`).join('')}</div>`:''}
   ${r.links.some(x=>x[1].includes('ancestry.com'))?'<p class="fine">Some records require a sign-in or archive access.</p>':''}</article>`;
 }else if(type==='photo'){
   zoom=1;
   h=`<div class="inspect"><div class="viewer">${img(id)}</div><div class="controls"><span id="dialogtitle">${r.title}</span>${ctrl('out',id,'Zoom out','min')}<button id="scale" ${act('fit')}>Fit</button>${ctrl('in',id,'Zoom in','plus')}</div><button class="credit" ${act('record',id)}>${r.pub} ${ico('right')}</button></div>`;
 }else{
   h=`<article class="note">${zenMark}<div class="eyebrow">Christmas 2026</div><h2 id="dialogtitle"><em>Dear Mom & Dad,</em></h2><p>I wanted to give you something we could open together.</p><p>Mom, there’s a page here with the name Albert J. Mansell on it twice. First there’s your grandfather Albert. Then there’s your dad, Jim. Between them is Lucy, the woman who ran the paint store. Someone even wrote down how many hours she and your dad worked that week.</p><p>Dad, six days later another census taker started a page in Gilberton. There are your parents, Frank and Mary Alice, twenty-five and twenty-three, with Frank’s mother. It’s hard for me to picture my grandparents younger than I am now.</p><p>I’d love to look through these with you and hear the things they never asked on those forms. What did everyone call each other? What did the shop smell like? Who made you laugh?</p><p>Those are the parts I want to remember.</p><p class="script">Merry Christmas, with love,<br>Alex</p><button class="primary" ${act('story','origins')}>${ico('book')} See the two pages</button> ${bookfile()}</article>`;
 }
 dlg.className=type==='record'?'sourceview':type;
 scrollBox.innerHTML=`<div class="dialogbar">${stack.length>1?`<button ${act('back')}>${ico('left')}Back</button>`:'<span>Leschik Family Archive</span>'}${ctrl('close',id,'Close','close')}<i class="reading"></i></div>`+h+(type==='photo'?'':studioFooter());
 scrollBox.onscroll=()=>{const length=scrollBox.scrollHeight-scrollBox.clientHeight;$('.reading').style.transform='scaleX('+(length>1?scrollBox.scrollTop/length:0)+')'};
 scrollBox.scrollTop=stack.at(-1).y;scrollBox.onscroll();
 $('.dialogbar .round').focus({preventScroll:true});
 if(type==='photo'){
   let el=$('.viewer'),down;
   el.ondblclick=e=>{const x=(el.scrollLeft+e.clientX-el.getBoundingClientRect().left)/el.scrollWidth,y=(el.scrollTop+e.clientY-el.getBoundingClientRect().top)/el.scrollHeight;
    if(zoom>1){enlarge('fit');return}enlarge('in');enlarge('in');
    el.scrollLeft=el.scrollWidth*x-el.clientWidth/2;el.scrollTop=el.scrollHeight*y-el.clientHeight/2;
   };
   el.onpointerdown=e=>{if(e.pointerType==='mouse'){down=[e.clientX+el.scrollLeft,e.clientY+el.scrollTop];el.setPointerCapture(e.pointerId);e.preventDefault()}};
   el.onpointermove=e=>{if(down){el.scrollLeft=down[0]-e.clientX;el.scrollTop=down[1]-e.clientY}};
   el.onlostpointercapture=el.onpointerup=()=>down=null;
 }
}
function enlarge(direction){
 const el=$('.viewer'),im=el.querySelector('img'),x=(el.scrollLeft+el.clientWidth/2)/el.scrollWidth,y=(el.scrollTop+el.clientHeight/2)/el.scrollHeight;
 let w=im.naturalWidth/im.naturalHeight;
 zoom=direction==='fit'?1:Math.max(1,Math.min(12,zoom*(direction==='in'?1.7:1/1.7)));
 im.style.width=Math.round(Math.min(el.clientWidth,el.clientHeight*w)*zoom)+'px';
 im.style.maxHeight='none';im.style.maxWidth='none';im.style.height='auto';el.scrollLeft=el.scrollWidth*x-el.clientWidth/2;el.scrollTop=el.scrollHeight*y-el.clientHeight/2;
 $('#scale').textContent=zoom<1.01?'Fit':Math.round(zoom*100)+'%';
}
function printRegister(){
 if(page==='tree')document.body.classList.add('registerPrint');
 $('#printed').innerHTML=`<h1>The Leschik Family Archive</h1><p>Family register of Mark Frank Leschik & Nancy Mansell Leschik • December 2026</p>
 <h2>Mark’s family</h2><p>Alex & Olivia Leschik → Mark Frank Leschik → Frank Leschik and Mary Alice Bendrick</p><p>Frank → Alexander Leschick and Mary Kolitila (probable)</p><p>Mary Alice → William J. Bendrick and Mary D. Shelcusky</p><p>William → Jacob and Mary Bendrick</p><p>Mary Dorothy → Thomas Shelcusky and Mary M. Albott</p><p>Mary M. → August Albott and Dorothy Wiemer (one certificate index)</p><h2>Nancy’s family</h2><p>Alex & Olivia Leschik → Nancy Mansell → Albert James Mansell Jr. and Janice Elizabeth Imschweiler</p><p>Jim → Albert James Mansell Sr. and Louisa Pott Foster</p><p>Albert Sr. → William Mansell and Ann Rushton</p><p>Louisa → Thomas Joseph Foster and Sarah Rebecca Knowles</p><p>Janice → Raymond Imschweiler and Mildred Gabor</p><p>Ann → James Rushton (two index matches)</p><p>Peter Imschweiler’s Civil War service is documented. No documented relationship to Janice has been established. The 1838 Rushton marriage remains a lead.</p>${img('shop50Detail')}<p>Saint Clair, April 1950 • ED 54-211, sheet 21, lines 24–26</p>${img('les50Detail')}<p>Gilberton, April 1950 • ED 54-66, sheet 20, households 137–138</p>${img('extract')}<p>Gilberton, June 8, 1900 • ED 220, sheet 7B, lines 76–80</p>${chapters.slice(1).map(c=>`<section><h2>${c.first} ${c.last}</h2><p>${c.label} · ${c.date}</p>${c.sections.map(([t,p])=>`<h3>${t}</h3><p>${p}</p>`).join('')}<p><b>Archival note</b> · ${c.archiveNote}</p><p><b>Sources</b> · ${c.refs.map(id=>records[id].title).join(' / ')}</p></section>`).join('')}<section><h2>Register of records</h2>${Object.values(records).map(r=>`<div><h3>${r.title}</h3><p>${r.pub}. ${r.note}</p>${r.links.map(([t,u])=>`<a href="${u}">${t} · ${new URL(u).hostname}</a>`).join('')}</div>`).join('')}</section>`;
 window.print();
}
document.addEventListener('click',e=>{
 const hit=e.target.closest('[data-action]');if(!hit)return;
 const {action:a,key:k}=hit.dataset;
 if(['story','record','photo','letter','relative','flagGuide'].includes(a))panel(a,k);
 if(a==='next'){stack.pop();panel('story',k)}
 if(a==='tree')go('tree');
 if(a==='close')dlg.close();
 if(a==='back'){stack.pop();let s=stack.at(-1);panel(s.type,s.id,true)}
 if(a==='step'||a==='select'){
  stop();show(a==='step'?index+Number(k):Number(k));
  if($('#stage').getBoundingClientRect().top < -35)$('#stage').scrollIntoView({behavior:motionOn()?'smooth':'instant',block:'start'});
 }
 if(a==='play'){if(timer)stop();else{hit.title='Pause slideshow';hit.classList.add('playing');hit.innerHTML=ico('pause')+' Pause';timer=setInterval(()=>show(index+1),8000)}}
 if(a==='jump'){const section=$('#era'+k);section.querySelector('h2').focus({preventScroll:true});section.scrollIntoView({behavior:motionOn()?'smooth':'instant',block:'start'})}
 if(a==='scanOnly'){scansOnly=!scansOnly;hit.setAttribute('aria-pressed',scansOnly);results()}
 if(a==='branch'||a==='time'){
   branch=k;
   try{history.replaceState(null,'','#'+page+'/'+k)}catch{}
   if(a==='branch'){family();if(window.scrollY>230)window.scrollTo(0,0)}else timeline()
   restoreFocus(a,k);
 }
 if(a==='print')printRegister();
 if(a==='filter'||a==='reset'){
   filter=a==='reset'?'All':k;if(a==='reset'){$('#query').value=query='';scansOnly=false;$('.scanOnly').setAttribute('aria-pressed','false');$('#query').focus()}
   document.querySelectorAll('[data-action="filter"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===filter));results()
 }
 if(['in','out','fit'].includes(a))enlarge(a);
});
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
window.onhashchange=route;
window.onkeydown=e=>{if(dlg.open&&dlg.classList.contains('photo')&&['+','=','-','0'].includes(e.key)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();enlarge(e.key==='-'?'out':e.key==='0'?'fit':'in')}
 if(!dlg.open&&page==='stories'&&['ArrowLeft','ArrowRight'].includes(e.key)){stop();show(index+(e.key==='ArrowRight'?1:-1));e.preventDefault()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
route();

