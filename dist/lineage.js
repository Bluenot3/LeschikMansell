// The connected pedigree, collateral households and unjoined research lines use separate structures.
// References name records in the evidence catalogue. Place codes describe the evidence, never genetic proportions.
const Heritage=(()=>{
 const geo={US:'United States',EN:'England',LT:'Lithuania',DE:'Germany'};
 const placePath={
  US:'Pennsylvania is the American home of the family. The flag marks a personal connection or a documented home.',
  LT:'The 1920 and 1930 census indexes name Lithuania for Jacob and Mary Bendrick. An earlier census used Russian Poland.',
  EN:'William and Ann Mansell gave England as their birthplace. Sarah Knowles also reported an English-born father.',
  DE:'The parent entries on Mary M. Shelcusky’s death certificate index report Germany for August Albott and Dorothy Wiemer.',
 };
 // [parents, places in display order, sources, personal note]
 const lines={
 alex:[['mark','nancy'],'US EN LT DE',...familyLives.alex.slice(1).reverse()],
 olivia:[['mark','nancy'],'US EN LT DE',...familyLives.olivia.slice(1).reverse()],
 mark:[['frank','alice'],'US LT DE',...familyLives.mark.slice(1).reverse()],
 nancy:[['jim','jan'],'US EN',...familyLives.nancy.slice(1).reverse()],
 frank:[['alec','mk'],'US',...familyLives.frank.slice(1).reverse()],
 alice:[['will','md'],'US LT DE',...familyLives.alice.slice(1).reverse()],
 jim:[['aj','lucy'],'US EN',...familyLives.jim.slice(1).reverse()],
 jan:[['raymond','mildred'],'US',...familyLives.jan.slice(1).reverse()],
 alec:[[],'US','siblings alexander les30','Michael’s published notice names Alexander as his father and Frank as his brother. Aleck Leschick, whose Pennsylvania death index entry dates to 1928 in Gilberton, is a possible match. His place of birth is still open.'],
 mk:[[],'US','siblings les30 les50Detail crossing maryl','In 1950 Mary was a widow and headed a household in Gilberton with her sons Harry and Frank and her daughter-in-law Mary Alice. The name Kolitila comes from Michael Leschick’s obituary. The identification rests on the sibling group.'],
 will:[['jacob','mb'],'US LT','union b20 will willdob mary willjr thomas','The 1920 West Mahanoy census index identifies William and his father Jacob as coal miners. William and Mary Dorothy raised nine children. Two of their sons, William Jr. and Thomas, served during World War II.'],
 md:[['ts','ma'],'US DE','union maryd cem schoolingM mary shel','The 1920 Frackville census index points to factory work for Mary Dorothy. She and William raised nine children. Their daughter Mary Alice later worked in garment factories and catering.'],
 aj:[['wm','ann'],'US EN',...familyLives.aj.slice(1).reverse()],
 lucy:[['tf','sarah'],'US EN',...familyLives.lucy.slice(1).reverse()],
 raymond:[[],'US',...familyLives.raymond.slice(1).reverse()],
 mildred:[[],'US',...familyLives.mildred.slice(1).reverse()],
 jacob:[[],'LT US','extract b20 jacob','The Gilberton sheet records a miner who owned his home free of a mortgage. It gives an arrival year of 1892. Later indexes give Lithuania as his birthplace. The death index points to West Mahanoy Township in 1931.'],
 mb:[[],'LT US','b20 maryb extract gilbert lak','Mary arrived in 1893, according to the 1900 census. In Gilberton she and Jacob shared a home with their children Joseph, Margaret and a baby. By 1910 the household included six children. Later census indexes give Lithuania as her birthplace.'],
 ts:[[],'US',...familyLives.ts.slice(1).reverse()],
 ma:[['aug','dor'],'US DE','marys old cem shel','Mary and Thomas raised a family in the coal region. The 1900 household includes Veronica, Lewis, Edward, Alex and Adam. In 1920 Mary lived in Frackville with her daughter Mary Dorothy. The index to Mary’s 1939 death certificate names August Albott and Dorothy Wiemer as her parents.'],
 wm:[[],'EN US','stoke74 mans81 apprenticeDetail miner20Detail wm28','English-born William worked as an engineer in Saint Clair. In 1900 his sons Albert and Harry were already at work, one learning to hang wallpaper and the other running a jig in a mine. William and Ann were still living in Saint Clair in 1920.'],
 ann:[['jamesR'],'EN US',...familyLives.ann.slice(1).reverse()],
 tf:[[],'US','ward90 fosters fost60','Thomas Joseph Foster was listed as a blacksmith in the South Ward. His possible earlier appearance as a mine worker in an English-born household would fit his age closely. The 1860 transcription alone cannot establish his parents.'],
 sarah:[[],'US EN',...familyLives.sarah.slice(1).reverse()],
 aug:[[],'DE','old marys','August is named as the father of Mary M. Shelcusky in a certificate index. His recorded birthplace is Germany. The index supplies no reliable personal dates.'],
 dor:[[],'DE','old marys','Dorothy is named as the mother of Mary M. Shelcusky. Her surname Wiemer and birthplace Germany come from a single indexed certificate. The original handwriting still needs checking.'],
 jamesR:[[],'EN','jamesR longton bryan','An English marriage and a Pennsylvania death point to a father named James Rushton. A man of that name born about 1817 appears in a possible Longton household. The census age and the proposed marriage to Mary Bryan remain unconfirmed.']
 };
 const rows=[['alex','olivia'],['mark','nancy'],['frank','alice','jim','jan'],['alec','mk','will','md','aj','lucy','raymond','mildred'],['jacob','mb','ts','ma','wm','ann','tf','sarah'],['aug','dor','jamesR']];
 const depth=id=>rows.findIndex(r=>r.includes(id));
 const sourceGrade={alec:'Probable identification',mk:'Probable identification',aug:'One certificate index',dor:'One certificate index',jamesR:'Two index matches'};
 const labels=['Alex & Olivia','Parents','Grandparents','Great-grandparents','2nd great-grandparents','3rd great-grandparents'];
 const keys={Together:'All branches',Mark:'Mark’s family',Nancy:'Nancy’s family',Leschik:'Leschik',Bendrick:'Bendrick',Shelcusky:'Shelcusky',Mansell:'Mansell',Rushton:'Rushton',Foster:'Foster',Knowles:'Knowles',Imschweiler:'Imschweiler',Gabor:'Gabor'};
 const focus={Mark:'mark',Nancy:'nancy',Leschik:'frank',Bendrick:'will',Shelcusky:'md',Mansell:'aj',Rushton:'ann',Foster:'lucy',Knowles:'sarah',Imschweiler:'raymond',Gabor:'mildred'};
 const steps=(id,accept={})=>{accept[id]=true;for(const p of lines[id][0])steps(p,accept);return accept};
 const reaches=(child,person)=>!!steps(child)[person];
 const visible=(k,id)=>k==='Together'||reaches(focus[k],id)||reaches(id,focus[k]);
 const short={alex:'Alex',olivia:'Olivia',mark:'Mark',nancy:'Nancy',frank:'Frank',alice:'Mary Alice',jim:'Jim',jan:'Janice',alec:'Alexander',mk:'Mary Kolitila',will:'William',md:'Mary Dorothy',aj:'Albert Sr.',lucy:'Lucy',raymond:'Raymond',mildred:'Mildred',jacob:'Jacob',mb:'Mary Bendrick',ma:'Mary Albott',ts:'Thomas',wm:'William Mansell',ann:'Ann',tf:'Thomas Foster',sarah:'Sarah',aug:'August',dor:'Dorothy',jamesR:'James'};
 const name=id=>people[id][0];
 const simpleName={jim:'Jim Mansell Jr.',jan:'Janice Imschweiler',aj:'Albert Mansell Sr.',lucy:'Louisa “Lucy” Foster',tf:'Thomas J. Foster',sarah:'Sarah R. Knowles',md:'Mary D. Shelcusky',mb:'Mary Bendrick',ma:'Mary M. Albott',nancy:'Nancy Mansell Leschik'};
 const dates={alex:'Founder · ZEN AI Co.',olivia:'Penn State student',mark:'Financial reporting',nancy:'Diagnostic radiologist',alec:'Possibly d. 1928',mk:'Possibly d. 1972',raymond:'Pottsville family',mildred:'Pottsville family',aug:'Germany',dor:'Germany',jamesR:'England'};
 const lifespan=id=>dates[id]??people[id][1];
 const pathTo=(id,src='alex')=>src===id?[id]:[src,...pathTo(id,lines[src][0].find(p=>reaches(p,id)))];
 const keyHint={alec:'Probable',mk:'Probable',aug:'Single index',dor:'Single index',jamesR:'Two indexes'};
 const press=(id,cl='')=>`<button class="kinLink ${cl}" ${act('relative',id)}>${name(id)}</button>`;
 const star=`<path id="flagStar" d="M0-2.7 .61-.82 2.57-.82 1 0.32 1.6 2.2 0 1.04-1.6 2.2-1 .32-2.57-.82-.61-.82Z" fill="white"/>`;
 const field=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const flagSymbols=`<svg width="0" height="0" aria-hidden="true" class="mint"><defs>${star}
 <symbol id="us" viewBox="0 0 190 100" preserveAspectRatio="none"><path fill="#fffdf4" d="M0 0H190V100H0z"/>${field(7,i=>`<rect fill="#bf243d" y="${i*200/13}" width="190" height="${100/13}"/>`)}<rect width="76" height="53.85" fill="#213b77"/>${field(9,y=>field(y%2?5:6,x=>`<use href="#flagStar" x="${(1+y%2+2*x)*76/12}" y="${(y+1)*5.38}"/>`))}</symbol>
 <symbol id="en" viewBox="0 0 30 18" preserveAspectRatio="none"><path fill="#fffbf2" d="M0 0h30v18H0z"/><path fill="#d52d39" d="M13 0h4v18h-4zM0 7h30v4H0z"/></symbol>
 ${Object.entries({LT:['#f7c442','#047854','#cb3444'],DE:['#191816','#d72732','#ffca42']}).map(([k,col])=>`<symbol id="${k.toLowerCase()}" viewBox="0 0 30 18" preserveAspectRatio="none">${col.map((f,i)=>`<rect width="30" height="${18/col.length+.12}" y="${i*18/col.length}" fill="${f}"/>`).join('')}</symbol>`).join('')}
 </defs></svg>`;
 function flag(k){return `<span class="ensign f-${k}" title="${geo[k]}" role="img" aria-label="${geo[k]}"><svg aria-hidden="true" width="100%" height="100%"><use href="#${k.toLowerCase()}" width="100%" height="100%"/></svg></span>`}
 const flagSet=(id,all=false)=>`<span class="flagset${all?' all':''}">${lines[id][1].split(' ').map(flag).join('')}</span>`;


// Engraving tools. Gradients run across the strokes, with hairline cuts in the laurel leaves.
 const golds=`<linearGradient id="metal" x1="0" y1="0" x2="1" y2=".7"><stop stop-color="#805125"/><stop offset=".17" stop-color="#ffe7a3"/><stop offset=".29" stop-color="#b47d37"/><stop offset=".44" stop-color="#efc271"/><stop offset=".52" stop-color="#fff8cb"/><stop offset=".63" stop-color="#cc9442"/><stop offset=".84" stop-color="#795121"/><stop offset="1" stop-color="#eac579"/></linearGradient>
 <linearGradient id="fold" x1="0" x2=".2" y1="0" y2="1"><stop stop-color="#fff1b4"/><stop offset=".38" stop-color="#deac58"/><stop offset=".65" stop-color="#92632d"/><stop offset=".88" stop-color="#734618"/><stop offset="1" stop-color="#d6ab59"/></linearGradient>
 <radialGradient id="sapphire" cx=".37" cy=".28" r=".76"><stop stop-color="#a2e3ed"/><stop offset=".19" stop-color="#31969e"/><stop offset=".6" stop-color="#175367"/><stop offset="1" stop-color="#051626"/></radialGradient>
 <radialGradient id="enamel" cx=".36" cy=".2" r=".85"><stop stop-color="#24465d"/><stop offset=".38" stop-color="#112e42"/><stop offset="1" stop-color="#06131e"/></radialGradient>
 <g id="grainleaf"><path fill="url(#fold)" stroke="#a7793d" stroke-width=".35" d="M0 0Q-1-11 10-16Q22-20 23-28C29-16 19-2 0 0Z"/><path fill="#fff3ab" opacity=".45" d="M0 0Q-1-11 10-16Q22-20 23-28Q18-10 0 0Z"/><path d="M-2 2Q17-11 22-24M5-3L7-10M10-7L11-14M16-13L17-18M7-5L14-6M14-11L20-12" fill="none" stroke="#714119" stroke-width=".72"/></g>
 <g id="curlleaf"><path stroke="url(#metal)" fill="url(#fold)" stroke-width=".9" d="M0 0C-7-11 5-22 15-21C6-15 11-9 10-7Q19-15 28-9Q21-9 18 0Q14 12 4 6C24 20 36-4 48-15Q46 4 36 9Q39 13 48 8Q43 22 24 20Q20 24 28 27Q-2 27 0 0Z"/><path d="M-2 1Q8 25 36 13M3 0Q0-11 11-18M9 4L22-7M23 15Q34 14 46-11M6 10L17 22" stroke="#694218" stroke-width=".9" fill="none"/></g>`;
 const pearl=(x,y,r=2.6)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#metal)" stroke="#714a27" stroke-width=".75"/><circle cx="${-r*.28}" cy="${-.3*r}" r="${r*.33}" fill="#fff6cf"/></g>`;
 const gem=(x,y,r=4)=>`<g transform="translate(${x} ${y})"><circle r="${r+1.4}" fill="url(#metal)" stroke="#362212" stroke-width=".6"/><circle r="${r}" fill="url(#sapphire)" stroke="#845222" stroke-width=".6"/><circle fill="white" cx="${-.3*r}" cy="${-.37*r}" r="${r/4}"/></g>`;
 const engrave=`<g id="quarter"><path d="M1 156C71 123 47 75 97 64C61 65 68 26 95 28C119 30 103 62 90 49C84 41 95 36 98 44M21 138Q90 112 132 128C86 120 83 158 109 156C134 154 120 136 112 143" fill="none" stroke="url(#metal)" stroke-width="3"/>
 <path d="M7 144Q55 121 64 87Q84 37 124 67M53 120Q70 86 94 86C113 86 108 104 100 102Q92 101 98 94" stroke="#b18040" stroke-width="1.3" fill="none"/>
 ${field(8,i=>`<use href="#grainleaf" transform="translate(${22+i*7.8} ${141-8*i-1.4*i*i*.2}) rotate(${-76+i*6}) scale(${.94-i*.04})"/><use href="#grainleaf" transform="translate(${15+i*10} ${142-5*i+.26*i*i}) rotate(${115-i*8}) scale(${.82-i*.047})"/>`)}
 <use href="#curlleaf" transform="translate(57 92) scale(-.77 -.87) rotate(17)"/><use href="#curlleaf" transform="translate(113 66) scale(.8 .86) rotate(20)"/><use href="#curlleaf" transform="translate(75 124) scale(.77 -.7) rotate(10)"/>
 ${pearl(55,79,4)}${gem(90,46,5)}${pearl(113,144,3)}
 </g>`;
 // A newly drawn family monogram. It is not a claim of arms.
 const arms=`<svg class="regalia" viewBox="-123 -5 246 213" aria-hidden="true"><defs>${golds}${engrave}
 <g id="mantle"><path fill="none" stroke="url(#metal)" stroke-width="2.75" d="M0 201Q68 185 80 133Q83 90 64 82C24 56 48 23 79 38C98 48 80 74 69 64C62 58 76 49 79 57M71 152Q114 126 101 90Q98 73 114 58M85 150C76 190 16 188 21 160"/>
 ${field(8,i=>`<use href="#grainleaf" transform="translate(${31+i*13.8-1.15*i*i} ${189-i*12.8}) rotate(${91-i*12}) scale(${.76-i*.019})"/>`)}
 <use href="#curlleaf" transform="translate(74 135) rotate(-49) scale(.94)"/><use href="#curlleaf" transform="translate(69 80) rotate(-14) scale(.83)"/><use href="#curlleaf" transform="translate(75 43) rotate(-155) scale(.7)"/>
 <path d="M12 195C48 194 72 166 75 152C90 172 70 189 55 188L61 178C51 190 24 207 12 195Z" fill="url(#fold)" stroke="url(#metal)" stroke-width="1.3"/>
 ${pearl(116,55,3)}${pearl(84,50,3.6)}${gem(71,58,3)}${gem(94,111,4)}
 </g>
 <path id="shieldplate" d="M-61 75Q-21 79 0 63Q21 79 61 75L56 117Q54 157 0 183Q-54 157-56 117Z"/>
 </defs>
 <use href="#mantle"/><use href="#mantle" transform="scale(-1 1)"/>
 <use href="#shieldplate" fill="url(#enamel)" stroke="#6f4719" stroke-width="13"/>
 <use href="#shieldplate" stroke="url(#metal)" stroke-width="9" fill="url(#enamel)"/>
 <use href="#shieldplate" fill="none" stroke="#fff4b7" stroke-width="1.5"/>
 <use href="#shieldplate" fill="none" transform="translate(0 14) scale(.865 .88)" stroke="#e5bc69" stroke-width="1.5" stroke-dasharray="2.3 2.4"/>
 <path d="M-40 88Q-31 147 0 168Q31 147 40 88" fill="none" stroke="#e3bc681c"/>
 <text fill="url(#metal)" stroke="#f9de94" stroke-width=".8" font-family="SerifA,serif" text-anchor="middle" x="0" y="146" font-size="87" font-weight="400" font-style="italic">L</text>
 <g fill="url(#fold)" stroke="#ffdf88" stroke-width=".9"><path d="M-38 62L-53 19Q-25 59-25 18Q-8 55 0 6Q8 55 25 18Q25 59 53 19L38 62Q0 47-38 62Z"/>
 <path d="M-39 52Q0 39 39 52L39 64Q0 50-39 64Z"/></g>
 ${[-52,-25,0,25,52].map((x,i)=>pearl(x,[19,17,7,17,19][i],i===2?6:4)).join('')}
 ${[-32,-16,0,16,32].map(x=>gem(x,51+x*x*.006,3.4)).join('')}
 ${gem(0,186,6)}${gem(0,67,4)}
 <path class="spark" d="M0 0 1 11 13 13 1 14 0 26-1 14-13 13-1 11Z" fill="#fffbdf" transform="translate(38 41)"/>
 </svg>`;
 const flourish=`<svg class="scrollwork" viewBox="0 0 330 216" aria-hidden="true"><g transform="translate(14 14)"><path d="M0 161Q29 136 35 99Q42 2 160 17C213 27 216 79 181 87C148 95 139 55 166 54C182 54 184 70 171 72C155 65 170 59 170 68M169 17Q260 24 295 68M45 80C57 5 146 26 133 51C124 66 105 46 119 43" fill="none" stroke="url(#metal)" stroke-width="2.1"/><path d="M2 178C31 153 48 96 82 91Q132 82 172 14M12 151C99 120 92 187 50 172Q30 162 58 155C71 155 68 168 61 165M125 34C191 7 201 135 268 105" fill="none" stroke="url(#metal)" stroke-width="1.4"/>
 <use href="#quarter" transform="translate(12 13) scale(.85)"/>
 ${field(13,i=>`<use href="#grainleaf" transform="translate(${42+i*17} ${20+.0038*(i*17-106)**2}) rotate(${i*5-20}) scale(${.91-i*.028})"/><use href="#grainleaf" transform="translate(${41+i*17} ${20+.0038*(i*17-106)**2}) rotate(${65+i*6}) scale(${.9-i*.024})"/>`)}
 <use href="#curlleaf" transform="translate(150 90) rotate(-8)"/><use href="#curlleaf" transform="translate(82 89) rotate(-36)"/><use href="#curlleaf" transform="translate(232 94) scale(.77 -.83) rotate(16)"/>${gem(171,68,4.4)}${gem(59,164,4.8)}${pearl(297,69,3.6)}${pearl(268,105)}
 </g></svg>`;


// An expanded pedigree is a graph, so the siblings can share the same parents without duplicating the rest of the tree.
 function plaque(id){
  const n=depth(id),s=lifespan(id),title=name(id),flags=lines[id][1].split(' ').map(x=>geo[x]).join(', ');
  return `<button class="heir level${n} ${keyHint[id]?'qualified':''}" ${act('relative',id)} data-member="${id}" aria-label="${title}${s?', '+s:''}${keyHint[id]?', '+sourceGrade[id]:''}" title="${title} · ${flags}">
   <i class="wall"></i>${flagSet(id)}<span class="fullName">${simpleName[id]||title}</span>${s?`<span class="yrs">${s}</span>`:''}${keyHint[id]?`<span class="qual">${keyHint[id]}</span>`:''}<i class="wall bottom"></i></button>`;
 }
 const positions=[[31,69],[25,75],[12.8,37.6,62.4,87.2],[6.25,18.75,31.25,43.75,56.25,68.75,81.25,93.75],[6.25,18.75,31.25,43.75,56.25,68.75,81.25,93.75],[34,47.2,68.75]];
 function row(group,i,k){
  const ids=group.filter(p=>visible(k,p));
  if(!ids.length)return '';
  const parents=i>1?rows[i-1].filter(q=>lines[q][0].some(p=>ids.includes(p))):[];
  let sets=parents.length?parents.map(q=>[q,lines[q][0].filter(p=>ids.includes(p))]):[['',ids]];
  return `<section class="generation g${i}" aria-label="${labels[i]}" style="--n:${ids.length};--gy:${i}"><h3>${labels[i]}</h3>${sets.map(([p,m])=>`<div class="twins">${p?`<span class="whose">${m.length===1?'Parent':'Parents'} of ${name(p)}</span>`:''}${m.map(id=>{
   const j=ids.indexOf(id);
   let x=k==='Together'||i===0?positions[i][group.indexOf(id)]:ids.length===1?50:ids.length===2?([30,70][j]):ids.length===3?[29,50,71][j]:16+68*j/(ids.length-1);
   if(k!=='Together'&&ids.length===3&&sets[0][1].length===1)x=[30,62,80][j];
   return `<div class="leafSpot" style="--u:${x}%;--order:${j}">${plaque(id)}</div>`;
  }).join('')}</div>`).join('')}</section>`;
 }
 const relation=id=>depth(id)===0?'Child of Mark & Nancy':['','Parent','Grandparent','Great-grandparent','2nd great-grandparent','3rd great-grandparent'][depth(id)]+' of Alex & Olivia';
 function person(id){
  const [p,f,s,body]=lines[id],path=depth(id)?pathTo(id).slice(1):[],child=Object.keys(lines).filter(k=>lines[k][0].includes(id)),profile=people[id],names=f.split(' ');
  return `<article class="folio"><div class="eyebrow">${relation(id)}</div>
    <h2 id="dialogtitle">${name(id)}</h2>
    ${lifespan(id)&&depth(id)>1?`<div class="lifeLine">${lifespan(id)}${sourceGrade[id]?' · '+sourceGrade[id]:''}</div>`:''}
    ${path.length?`<div class="chain">${['Alex & Olivia',...path.map(k=>short[k])].map(n=>`<span>${n}</span>`).join('')}</div>`:''}
    ${id==='alice'?`<button class="medPhoto" ${act('photo','mary')}>${img('mary')}</button>`:''}
    ${familyLives[id]?'<h3 class="lifeWork">'+familyLives[id][0]+'</h3>':''}
    <p>${body}</p>
    <button class="primary" ${act('story',profile[2])}>${ico('book')} ${byId[profile[2]].tab}</button>
    <div class="blood">${p.length?`<h3>${p.length===1?'Known parent':'Parents'}</h3>${p.map(x=>press(x)).join('')}`:''}
    ${child.length?`<h3>${child.length===1?'Next generation':'Children'}</h3>${child.map(x=>press(x)).join('')}`:''}
    ${depth(id)===0?`<h3>Sibling</h3>${press(id==='alex'?'olivia':'alex')}`:''}</div>
    <h3>Family places</h3>${names.map((k,i)=>`<div class="originEntry">${flag(k)}<div><b>${geo[k]}</b><p>${placeCopy(id,k,i)}</p></div></div>`).join('')}
    <h3>Sources for this entry</h3>${s.split(' ').map(k=>recButton(records[k])).join('')}</article>`;
 }
 function placeCopy(id,k,i){
  if(k==='DE'&&['aug','dor','ma'].includes(id))return placePath.DE;
  if(k==='US'&&['raymond','mildred'].includes(id))return 'Their daughter Janice was born in Pottsville, Pennsylvania. This marks a family connection. Their own birthplaces are unconfirmed.';
  if(k==='EN'&&id==='jamesR')return 'Ann’s 1874 marriage record in Staffordshire is the basis for the English connection. The exact town of James’s birth is unconfirmed.';
  if(k==='EN'&&['sarah','lucy'].includes(id))return 'In 1900 the census taker recorded Pennsylvania as Sarah’s birthplace and England as her father’s.';
  if(k==='EN'&&['wm','ann','aj'].includes(id))return 'Both William and Ann are recorded as English-born in 1900. In 1950 their son Albert also reported England for both parents.';
  if(k==='US'&&i)return 'The Pennsylvania records place this family in Schuylkill County.';
  return placePath[k];
 }
 function flagGuide(){
  return `<article class="folio"><div class="eyebrow">Reading the tree</div><h2 id="dialogtitle">Flags &amp; <em>family places</em></h2>
  <p>The largest flag marks a person’s recorded home, birthplace or closest known family place. Small flags mark places reached through parents and earlier generations. Alex and Olivia share the same two lines.</p>
  ${Object.keys(geo).map(k=>`<div class="originEntry">${flag(k)}<div><b>${geo[k]}</b><p>${placePath[k]}</p></div></div>`).join('')}
  <p class="fine">Modern flags are geographic guides. Their sizes do not measure ancestry, citizenship or DNA. In particular, Austria and Poland appear in different records for Mary and Metro. They are retained in the source notes.</p>
  <h3>Reading the branches</h3><p>Solid branches follow the family register. A broken line marks a probable identification. A dotted line marks two names reported on one indexed certificate. A separate research section keeps unresolved relationships visible.</p>
  <p class="fine">The crowned L is an original ornament drawn for this family archive. It carries no claim of historic arms or title.</p>
  ${['janNotice','les50Detail','navy','b20','old','jamesR'].map(k=>recButton(records[k])).join('')}</article>`;
 }
 const households=[
 ['Mark','Frank & Mary Alice Leschik','Mark’s siblings','Cynthia Golden|Frank Leshik (Marla)|Mary Alice Snopek','mary'],
 ['Mark','The Leschik grandchildren','Mary Alice’s family notice','Christian Golden|Nina Golden Kreiser|David Leshik|Alex Leschik|Olivia Leschik|Bobby Snopek|Abigail Snopek|Peyton Snopek|Halle Snopek','mary'],
 ['Nancy','Jim & Janice Mansell','Nancy’s siblings','Matthew Mansell (Agnes)|Paul Mansell (Michelle)|Ann Heatwole (Scott)|Jennifer Geppert (Steve)','janNotice'],
 ['Nancy','The Mansell grandchildren','Janice’s family notice','Emily Mansell|Sarah Mansell|Madison Mansell|Olivia Leschik|Abigale Geppert|Dillon Heatwole|Alex Leschik','janNotice'],
 ['Leschik','Alexander & Mary Leschick','Frank’s probable siblings','Metro Leschick|Harry Leschick|Anna Kipila|Nancy Daniels|Michael Leschick|Mary Revak','siblings'],
 ['Leschik','Peter & Nancy Daniels','Nancy Leschick’s children','Florence Jarzynko|Stanley Daniels','daniels'],
 ['Leschik','Michael & Margaret Kritak Leschick','Michael’s children','Michael Leschick|Alexandra Cuono','siblings'],
 ['Bendrick','William & Mary Dorothy Bendrick','Mary Alice’s siblings','William J. Bendrick Jr.|Thomas J. Bendrick|Patricia Hribar|Dorothy Marousky|Joanna Fritz|Regina Kacergis|James Bendrick|Joseph Bendrick','mary'],
 ['Bendrick','William Bendrick Jr. & Ann Monica Vilkauskas','Mary Alice’s brother · contributed tree','A 1945 marriage in Mount Carmel','willjr'],
 ['Bendrick','Bendrick marriages','Mary Alice’s sisters · county index','Dorothy & Vincent Marowsky|Joanna & Alfred Fritz|Regina & John Kacergis','moremarriages'],
 ['Bendrick','Jacob & Mary Bendrick','William’s siblings in the census indexes','Joseph|Margaret “Maggie”|Annie|Anthony|Mary','gilbert'],
 ['Shelcusky','Thomas & Mary Shelcusky','Mary Dorothy’s family in the 1900 index','Veronica|Lewis|Edward|Alex|Adam','shel'],
 ['Mansell','Albert & Lucy Mansell','Jim’s brother and business partner','John “Jack” Mansell','brothers'],
 ['Mansell','William & Ann Mansell','Albert’s family in the household records','William|Ellen|Isabella|Gertrude|Harry|Frank S.','mans81'],
 ['Foster','Thomas & Sarah Foster','Lucy’s siblings at home in 1900','William|George|Edwin|Elsie','schoolDetail']
 ];
 function relatives(k){
  const list=households.filter(([v])=>k==='Together'||v===k||v==='Mark'&&['Leschik','Shelcusky','Bendrick'].includes(k)||k==='Mark'&&['Leschik','Shelcusky','Bendrick'].includes(v)||k==='Nancy'&&['Mansell','Foster'].includes(v)||v==='Nancy'&&['Gabor','Imschweiler','Foster','Mansell','Rushton','Knowles'].includes(k)||v==='Foster'&&k==='Knowles'||v==='Mansell'&&k==='Rushton');
  return `<div class="wider" id="kin"><div class="subhead"><h2>Branches of the <em>family</em></h2><span>${list.length} family groups</span></div>
   <div class="kinships">${list.map(([v,title,who,names,r])=>`<button class="kinship" ${act('record',r)}><span>${who}</span><strong>${title}</strong>
    <span class="children">${names.split('|').map(a=>`<span>${a}</span>`).join('')}</span></button>`).join('')}</div></div>`;
 }
 const trailData=[
  ['1907','Raymond W. Imschmeiler','Mount Carmel · A one-letter difference','ray07'],
  ['1871','James & Mary Rushton','Longton · Possible household of Ann','longton'],
  ['1860','Joseph & Elizabeth Foster','Saint Clair · Possible parents of Thomas','fost60'],
  ['1838','James Rushton & Mary Bryan','Newcastle · Possible marriage','bryan'],
  ['1784','Leonard Rushton','Stoke · Burial register','stoke18'],
  ['1750','William Mansell & Anne Pountney','Shipton · Marriage register','shipton'],
  ['1681','William Mansell','Shrewsbury · Probate index','shrews'],
  ['1677','Alicia Rushton','Burslem · Burial register','burslem'],
  ['1672','Alice Bryan','Stoke · Daughter of Thos. and Margret','stoke17']
 ];
 function investigations(){
  const leads=items=>`<div class="evidenceGrid">${items.map(([d,n,p,k])=>`<button class="clue" ${act('record',k)}><time>${d}</time><span><strong>${n}</strong><span>${p}</span></span>${ico('doc')}</button>`).join('')}</div>`;
  return `<section class="wider" id="trails"><div class="subhead"><h2>Earlier <em>records</em></h2></div>
   <p class="explain">These leads sit outside the connected tree. Select an entry to see the source and the evidence still needed to join it to the family.</p>
   <div class="loose"><div><span class="overline">The Civil War question</span><h3>Sergeant Peter Imschweiler</h3>
   <p>Janice’s obituary identifies her father as Raymond. The records here do not yet establish how Raymond fits into Peter’s family. Two paths to trace are Peter’s brothers Lorenz and John, and his sons Lorenz, Albert and George.</p><button class="secondary" ${act('story','service')}>${ico('book')} Read the service file</button></div>
   <div class="ped-mini"><span>Peter’s proposed line · contributed genealogy</span>
   ${[['Peter Imschweiler & Elizabeth Hostler','1837–1878 · Peter’s service and pension','peter'],['Johann Jacob Imschweiler & Maria Wilhelmina Rothenberger','1799 & 1801 · Birth years','pal'],['Johann Peter Imbsweiler & Margretha Elisabetha Eissenacher','1762 & 1771 · Married in Niedermoschel','moschel'],['Johann Wendelin Imbsweiler & Anna Margaretha Porth','1726 & 1734 · Birth years','moschel']].map(([n,d,k])=>`<button ${act('record',k)}><strong>${n}</strong><small>${d}</small></button>`).join('')}</div></div>
   <h3 class="clueHeading">An earlier Imbsweiler household</h3>
   <p class="explain">A second genealogy places the name in Obermoschel. A church register survives for this period. The connection to Johann Wendelin, born in 1726, remains unknown.</p>
   ${leads([['1669','Johann Georg Imbsweiler','Obermoschel · Contributed genealogy','obermoschel'],['1719','Anna Elisabetha Imbsweiler & Johann Justus Lindemann','Obermoschel · Reported marriage','obermoschel']])}
   <h3 class="clueHeading">Households to compare</h3>${leads(trailData.slice(0,4))}
   <h3 class="clueHeading">Names in the English registers</h3><p class="explain">The surnames appear in these counties in the 1600s and 1700s. A shared surname and place alone cannot establish kinship. Bryan is itself still a lead.</p>${leads(trailData.slice(4))}
  </section>`;
 }

 // RENDER TREE
 let observer,refresh,abort,fit=false;
 function disconnect(){
  observer?.disconnect();
  abort?.abort();
  cancelAnimationFrame(refresh);
 }
 function offshoot(x,y,dir=1,big=1){
  return `<g transform="translate(${x} ${y}) scale(${big*dir} ${big})"><path d="M0 0C13 2 23-5 33-16Q22-2 5 1" fill="url(#metal)" stroke="#e8c07c" stroke-width=".5"/><use href="#grainleaf" transform="translate(9 0) rotate(70) scale(.49)"/><use href="#grainleaf" transform="translate(16 -3) rotate(2) scale(.55)"/><use href="#grainleaf" transform="translate(27 -10) rotate(20) scale(.4)"/>${pearl(8,-4,1.8)}</g>`;
 }
 function trace(area,id){
  area.classList.toggle('tracing',!!id);
  area.querySelectorAll('[data-member],[data-to]').forEach(n=>{
   const h=n.dataset.member||n.dataset.to;
   n.classList.toggle('lit',!!id&&(reaches(h,id)||reaches(id,h)));
  });
 }
 // Use measured card edges. The same tree can be shown as a framed overview or as paired households on a phone.
 function draw(area){
  const paper=area.querySelector('.timber'),w=area.offsetWidth,h=area.offsetHeight;
  const view=area.getBoundingClientRect(),scale=view.width/w;
  if(!w||!scale)return;
  paper.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const measure=el=>{const b=el.getBoundingClientRect();return {x:(b.left+b.width/2-view.left)/scale,top:(b.top-view.top)/scale,end:(b.bottom-view.top)/scale}};
  let at={};
  for(const node of area.querySelectorAll('[data-member]'))at[node.dataset.member]=measure(node);
  let out=`<defs><linearGradient id="branchGold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="89" y2="49" spreadMethod="reflect"><stop stop-color="#936124"/><stop offset=".3" stop-color="#e5b158"/><stop offset=".6" stop-color="#fff0bb"/><stop offset="1" stop-color="#ad7732"/></linearGradient></defs>`;
  function branchPath(d,id,weight,ornament=''){
   const broken=['mk','alec'].includes(id)?'8 5':['aug','dor'].includes(id)?'1 6':'none';
   const width=broken==='none'?weight:3;
   const run=`<path d="${d}" `;
   out+=`<g data-to="${id}" stroke-linecap="round" stroke-linejoin="round">
    <g fill="none" stroke-dasharray="${broken}">${run}stroke="#27180d" stroke-width="${width+1.6}"/>${run}stroke="url(#branchGold)" stroke-width="${width}"/>${run}stroke="#fff1b7" stroke-opacity=".66" transform="translate(0 -.6)" stroke-width="${width*.27}"/></g>
    ${broken==='none'?run+'class="sun" stroke="#fffbd9" stroke-width="1.8" fill="none" pathLength="100"/>':''}${ornament}</g>`;
  }
  const center=w/2;
  if(area.classList.contains('paired')){
   for(const group of area.querySelectorAll('.twins')){
    const pts=Array.from(group.querySelectorAll('[data-member]'),el=>el.dataset.member);
    const y=Math.min(...pts.map(id=>at[id].top))-14;
    for(const id of pts){
     const p=at[id],side=Math.sign(p.x-center)||1;
     branchPath(`M${center} ${y-5} C${center+side*17} ${y+7} ${p.x} ${y-7} ${p.x} ${p.top+4}`,id,2.4,Math.abs(center-p.x)>50?offshoot((center+p.x)/2,y+1,side,.58):'');
    }
    out+=gem(center,y,3.4);
   }
  }else{
   const middle=(at.mark||at.nancy).top-(area.classList.contains('compact')?20:26);
   for(const id of ['alex','olivia']){
    const p=at[id],side=id==='alex'?-1:1;
    branchPath(`M${p.x} ${p.end-1}C${p.x} ${middle+8} ${center+side*72} ${middle-26} ${center} ${middle}`,id,5,offshoot(p.x,p.end+5,side,.95));
   }
   for(const id of Object.keys(at).slice(2)){
    const p=at[id],d=depth(id),kid=Object.keys(at).find(x=>lines[x][0].includes(id));
    let q=d===1?{x:center,end:middle}:at[kid];
    if(!q)continue;
    let x=q.x,y=q.end-1,u=p.x,v=p.top+2,dy=v-y,dx=u-x,hand=Math.sign(dx)||1;
    if(d===1){
     const m=(x+u)/2;
     branchPath(`M${x} ${y} C${x+dx*.19} ${y+28} ${u} ${v-34} ${u} ${v}`,id,5,Math.abs(dx)>100?offshoot(m,y+11,hand,1)+offshoot(m+hand*47,y+9,hand,.8):'');
     continue;
    }
    if(d===4 && lines[kid][0].every(parent=>at[parent])){
     const [first,second]=lines[kid][0],cx=(at[first].x+at[second].x)/2,cy=y+(Math.min(at[first].top,at[second].top)-y)*.52;
     if(id===first){
      branchPath(`M${x} ${y} C${x} ${cy+1} ${cx} ${y} ${cx} ${cy}`,kid,3.8,pearl(x,y,3)+gem(cx,cy,3.1));
     }
     branchPath(`M${cx} ${cy} C${cx+(.18*(u-cx))} ${cy+9} ${u} ${v-18} ${u} ${v}`,id,2.8,offshoot((u+cx)/2,cy+(v-cy)*.32,Math.sign(u-cx),Math.min(.7,dy/94))+pearl(u,v-3,3));
     continue;
    }
    const line=`M${x} ${y}C${x} ${y+dy*.63} ${u} ${v-dy*.63} ${u} ${v}`;
    const mx=x+dx/2,my=y+dy/2;
    let leaves='';
    if(Math.abs(dx)>40){
     const s=Math.min(1.18,Math.abs(dx)/121,dy/44);
     leaves=offshoot(mx,my,hand,s)+offshoot(mx,my,-hand,s*.85);
     if(Math.abs(dx)>145&&dy>37&&d!==4){
      leaves+=`<use href="#curlleaf" transform="translate(${mx-hand*42} ${my-4}) scale(${-hand*.72} -.62)"/>${pearl(mx+hand*51,my+3,2.35)}`;
     }
    }else if(dy>25)leaves=offshoot(mx,my,1,.65)+offshoot(mx,my,-1,.65);
    branchPath(line,id,d===2?4.2:3.25,leaves+pearl(x,y+2,3.3)+pearl(u,v-3,3.3));
   }
   out+=gem(center,middle,6);
  }
  paper.innerHTML=out;
 }
 function mount(k){
  disconnect();fit=false;
  const set=rows.flat().filter(id=>visible(k,id)),n=new Set(set.map(depth)).size;
  main.innerHTML=`<section class="royal">
  ${flagSymbols}
  <div class="heritageHeading">
   <div class="r-title"><h1>Family <em>Tree</em></h1><span>${n} generations <i></i> ${set.length} names</span></div>
   <div class="heraldTools">
    <label class="prune">${ico('branch')}<select aria-label="Show family branch" id="branchSelect">${Object.entries(keys).map(([v,t])=>`<option value="${v}" ${k===v?' selected':''}>${t}</option>`).join('')}</select>${ico('right')}</label>
    <button id="fitTree" type="button" aria-pressed="false"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"><path d="M3 9V3H9M15 3H21V9M3 15V21H9M21 15V21H15M8 8H16V16H8Z"/></svg><span>Fit tree</span></button>
    <button class="flagsGuide" ${act('flagGuide')}><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 22V4C10 0 14 8 21 3V15C15 19 10 11 4 15"/></svg>Flag guide</button>
   </div>
  </div>
  <div class="plateTitle"><span>The Leschik Family Archive</span><span>${keys[k]} · ${n} generations</span></div>
  <div id="artFrame"><div id="pedigreeArt" class="${k==='Together'?'entire':'partial'}">
   ${arms}<div class="corners" aria-hidden="true">${flourish.repeat(4)}</div>
   <svg class="timber" aria-hidden="true"></svg>
   ${rows.map((group,i)=>row(group,i,k)).join('')}
  </div></div>
  <div class="readingTree"><span>Select a name for its story and sources.</span><div><span><i></i>Family link</span><span><i></i>Probable</span><span><i></i>One index</span></div></div>
  <div class="plateFoot">Leschik &amp; Mansell &nbsp; · &nbsp; Schuylkill County, Pennsylvania <span>Flags show family places. A dashed branch indicates a probable link.</span></div>
  <div class="waypoints"><button data-waypoint="kin">Family groups</button><button data-waypoint="trails">Earlier records</button><span></span>${bookfile()}<button id="treePrint">${ico('print')} Print tree</button><button ${act('print')}>${ico('print')} Print register</button></div>
  ${relatives(k)}${investigations()}
  <button class="returnTree" data-waypoint="main">Back to the tree</button>
  </section>`;
  const area=$('#pedigreeArt'),frame=$('#artFrame'),fitBtn=$('#fitTree');
  let printing=false;
  function layout(){
   if(printing)return;
   const paired=!fit&&frame.clientWidth<1010;
   area.classList.toggle('paired',paired);
   area.classList.toggle('compact',!fit&&!paired&&innerHeight<1090);
   frame.classList.toggle('scaled',fit);
   area.style.width=fit?'1360px':'';
   const scale=fit?Math.min(frame.clientWidth/1360,Math.max(250,innerHeight-document.querySelector('.heritageHeading').offsetHeight-14)/area.offsetHeight,1.25):1;
   frame.style.height=fit?Math.ceil(scale*area.offsetHeight)+'px':'';
   area.style.transform=fit?`scale(${scale})`:'';
   area.style.left=fit?Math.max(0,(frame.clientWidth-scale*1360)*.5)+'px':'';
   draw(area);
  }
  const sync=()=>{cancelAnimationFrame(refresh);refresh=requestAnimationFrame(layout)};
  observer=new ResizeObserver(sync);
  observer.observe(frame);observer.observe(area);
  abort=new AbortController();
  window.addEventListener('resize',sync,{signal:abort.signal});
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&fit&&!dlg.open&&!e.defaultPrevented)fitBtn.click()},{signal:abort.signal});
  $('#branchSelect').onchange=e=>go(e.target.value==='Together'?'tree':'tree/'+e.target.value);
  fitBtn.onclick=()=>{
   fit=!fit;
   fitBtn.setAttribute('aria-pressed',String(fit));
   fitBtn.querySelector('span').textContent=fit?'Read names':'Fit tree';
   layout();
   if(fit&&frame.getBoundingClientRect().bottom>innerHeight)document.querySelector('.heritageHeading').scrollIntoView({block:'start'});
  };
  function typeset(){
   if(printing || document.body.classList.contains('registerPrint'))return;
   printing=true;
   document.body.classList.add('ancestryPrint');
   frame.classList.remove('scaled');frame.style.height='';
   area.classList.remove('paired','compact');area.style.cssText='width:1360px;';
   trace(area);
   draw(area);
  }
  function restore(){
   document.body.classList.remove('registerPrint','ancestryPrint');
   printing=false;
   layout();
  }
  window.addEventListener('beforeprint',typeset,{signal:abort.signal});
  window.addEventListener('afterprint',restore,{signal:abort.signal});
  $('#treePrint').onclick=()=>{document.body.classList.remove('registerPrint');window.print()};
  for(const btn of main.querySelectorAll('[data-waypoint]'))btn.onclick=()=>{
   const target=document.getElementById(btn.dataset.waypoint);
   target.tabIndex=-1;target.focus({preventScroll:true});
   if(target===main)window.scrollTo({top:0,behavior:motionOn()?'smooth':'instant'});
   else target.scrollIntoView({behavior:motionOn()?'smooth':'instant'});
  };
  for(const btn of area.querySelectorAll('[data-member]')){
   btn.onpointerenter=e=>{if(e.pointerType!=='touch')trace(area,btn.dataset.member)};
   btn.onpointerleave=()=>trace(area);
   btn.onfocus=()=>trace(area,btn.dataset.member);
   btn.onblur=()=>trace(area);
  }
  layout();
 }
 return {mount,disconnect,person,flagGuide,keys};
})();
