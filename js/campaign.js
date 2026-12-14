(()=>{const $=s=>document.querySelector(s);
const SAVE='mythirion-rise-save-v1';
let chapterIndex=0,sceneIndex=0,history=[];
try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');if(s){chapterIndex=Math.min(s.chapter||0,CAMPAIGN.length-1);sceneIndex=s.scene||0;history=s.history||[]}}catch(e){}
const log=$('#action-log'),choices=$('#choice-list');
let toastTimer;const toast=m=>{const el=$('#toast');el.textContent=m;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2800)};
function save(){try{localStorage.setItem(SAVE,JSON.stringify({chapter:chapterIndex,scene:sceneIndex,history}))}catch(e){}}
function entry(title,sub,paras,kind='M'){const a=document.createElement('article');a.className='panel narrative narrative-entry';
 const top=document.createElement('div');top.className='narrative-top';
 const ic=document.createElement('div');ic.className='narrator-icon';ic.textContent=kind;
 const nm=document.createElement('div');nm.className='narrator-name';nm.textContent=title;
 const sm=document.createElement('small');sm.textContent=sub;nm.append(sm);top.append(ic,nm);a.append(top);
 paras.forEach(v=>{const p=document.createElement('p');p.textContent=v;a.append(p)});log.append(a);return a}
function chapter(){return CAMPAIGN[chapterIndex]}
function renderChapterList(){const list=$('.session-list');if(!list)return;list.innerHTML='';
 CAMPAIGN.forEach((c,i)=>{const d=document.createElement('button');d.className='session chapter-item'+(i===chapterIndex?' active':'');
  d.innerHTML='<strong></strong><small></small>';d.querySelector('strong').textContent=c.label+' — '+c.title;
  d.querySelector('small').textContent=c.place;d.addEventListener('click',()=>{chapterIndex=i;sceneIndex=0;save();startChapter()});list.append(d)})}
function render(){const c=chapter(),s=c.scenes[sceneIndex];
 $('#chapter-title').textContent=c.title;$('#scene-meta').textContent=(c.label+' · '+c.age+' · '+c.place).toUpperCase();
 $('#scene-tag').textContent=s.tag;$('#scene-kicker').textContent=s.kicker;$('#scene-heading').textContent=s.heading;
 $('#scene-art').className='scene-art '+s.art;$('#choice-prompt').textContent=s.prompt;
 $('#choice-count').textContent='CENA '+(sceneIndex+1)+' DE '+c.scenes.length;
 $('#objective-title').textContent=s.objective;$('#objective-copy').textContent=s.objectiveCopy;
 const hs=$('#home-status');if(hs)hs.textContent=s.home;const gs=$('#group-status');if(gs)gs.textContent=s.group;
 if(s.condition)$('#ino-condition').textContent=s.condition;
 const total=CAMPAIGN.reduce((n,x)=>n+x.scenes.length,0);
 const done=CAMPAIGN.slice(0,chapterIndex).reduce((n,x)=>n+x.scenes.length,0)+sceneIndex;
 $('#chapter-progress').style.width=Math.round(done/total*100)+'%';
 $('#progress-label').textContent=c.label.toUpperCase()+' · '+(chapterIndex+1)+' DE '+CAMPAIGN.length+' CAPÍTULOS';
 const age=$('.level-row span:last-child');if(age)age.textContent=c.age;
 renderChapterList();
 choices.innerHTML='';
 s.choices.forEach((ch,i)=>{const b=document.createElement('button');b.className='choice-button';b.type='button';
  b.innerHTML='<span class="choice-number">0'+(i+1)+'</span><span class="choice-copy"><strong></strong><small></small></span><span class="choice-arrow">↗</span>';
  b.querySelector('strong').textContent=ch[0];b.querySelector('small').textContent=ch[1];
  b.addEventListener('click',()=>choose(i));choices.append(b)})}
function startChapter(){log.innerHTML='';render();const c=chapter();
 entry('NARRAÇÃO · MYTHIRION RISE',c.label.toUpperCase()+' · CENA 1',c.scenes[0].text);
 window.scrollTo({top:0,behavior:'smooth'})}
function choose(i){const c=chapter(),s=c.scenes[sceneIndex],ch=s.choices[i];
 if(typeof s.correct==='number'&&i!==s.correct){
  history.push({chapter:c.label,scene:sceneIndex+1,choice:'Caminho errado: '+ch[0]});save();
  entry('CAMINHO ERRADO','FORA DA ROTA CANÔNICA',[ch[0]+'. '+ch[2],'Este caminho não é o que o livro confirma — por enquanto ele termina aqui. No futuro, as opções erradas vão abrir finais diferentes.'],'!');
  toast('Opção errada. A rota canônica continua esperando.');return}
 history.push({chapter:c.label,scene:sceneIndex+1,choice:ch[0]});
 entry('ESCOLHA DE INO',c.label.toUpperCase()+' · CENA '+(sceneIndex+1),[ch[0]+'. '+ch[1]],'I');
 entry('NARRAÇÃO · MYTHIRION RISE','CONSEQUÊNCIA',[ch[2]]);
 sceneIndex++;
 if(sceneIndex<c.scenes.length){save();render();const e=entry('NARRAÇÃO · MYTHIRION RISE','CENA '+(sceneIndex+1),c.scenes[sceneIndex].text);
  e.scrollIntoView({behavior:'smooth',block:'center'});toast('Cena concluída. A rota canônica continua.')}
 else finishChapter()}
function finishChapter(){const c=chapter();const last=chapterIndex>=CAMPAIGN.length-1;
 save();
 choices.innerHTML='<div class="chapter-end"><span class="end-mark">✦</span><h3></h3><p></p>'+
  (last?'<button class="send-btn" id="restart-all">RECOMEÇAR A JORNADA ↺</button>'
       :'<button class="send-btn" id="next-chapter">PRÓXIMO CAPÍTULO ↗</button>')+'</div>';
 choices.querySelector('h3').textContent=last?'Você chegou ao último capítulo publicado.':c.label+' concluído.';
 choices.querySelector('p').textContent=last
  ?'Capítulo 20 — MÁSCARA QUEBRADA é o último postado no Wattpad. A jornada continua quando o livro continuar.'
  :'A rota canônica foi preservada. Suas escolhas ficaram registradas no diário.';
 $('#choice-prompt').textContent=last?'Fim do conteúdo publicado':'Capítulo concluído';
 $('#choice-count').textContent=(chapterIndex+1)+' DE '+CAMPAIGN.length+' CAPÍTULOS';
 const nb=$('#next-chapter');if(nb)nb.addEventListener('click',()=>{chapterIndex++;sceneIndex=0;save();startChapter()});
 const rb=$('#restart-all');if(rb)rb.addEventListener('click',()=>{chapterIndex=0;sceneIndex=0;history=[];save();startChapter()});
 choices.querySelector('.chapter-end').scrollIntoView({behavior:'smooth',block:'center'});
 toast(last?'Último capítulo publicado concluído.':'Capítulo concluído.')}
$('#send-action').addEventListener('click',()=>{const f=$('#player-action'),v=f.value.trim();
 if(!v){f.focus();toast('Escreva uma ação ou pensamento de Ino.');return}
 history.push({chapter:chapter().label,scene:sceneIndex+1,choice:'Ação livre: '+v});save();
 entry('AÇÃO LIVRE DE INO','REGISTRO NO DIÁRIO',[v],'I');f.value='';
 toast('Ação registrada no diário. O cânone segue preservado.')});
$('#sheet-open').addEventListener('click',()=>$('#sheet-modal').classList.add('open'));
$('#sheet-close').addEventListener('click',()=>$('#sheet-modal').classList.remove('open'));
$('#sheet-modal').addEventListener('click',e=>{if(e.target.id==='sheet-modal')e.currentTarget.classList.remove('open')});
document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const t=btn.dataset.target;
 if(t==='character')$('#sheet-modal').classList.add('open');
 else if(t==='journal')toast(history.length?history.slice(-6).map(h=>h.chapter+' cena '+h.scene+': '+h.choice).join(' · '):'As escolhas aparecerão no diário conforme a jornada avançar.');
 else if(t==='inventory')toast('Inventário narrativo: os itens aparecem conforme o livro os confirma.');
 else toast('Você está acompanhando a rota canônica de Ino.')}));
$('#new-session').addEventListener('click',()=>{if(confirm('Recomeçar a jornada desde o prólogo? O progresso salvo será apagado.')){
 chapterIndex=0;sceneIndex=0;history=[];save();startChapter()}});
document.addEventListener('click',e=>{const b=e.target.closest('#powers-toggle');if(!b)return;
 const c=$('#powers-content');const open=b.getAttribute('aria-expanded')==='true';
 b.setAttribute('aria-expanded',String(!open));c.hidden=open});
const start=$('#start-canon');
if(start){if(chapterIndex>0||sceneIndex>0)start.querySelector('span').textContent='CONTINUAR A JORNADA DE INO';
 start.addEventListener('click',()=>{$('#campaign-intro').hidden=true;$('#game-workspace').hidden=false;
  startChapter();toast('Rota canônica: prólogo ao capítulo 20, último postado no Wattpad.')})}
})();
