(()=>{const $=s=>document.querySelector(s);
const SAVE='mythirion-rise-save-v2',OLD_SAVE='mythirion-rise-save-v1';
let chapterIndex=0,sceneIndex=0,history=[],flags={},unlocked=[],route=null,routeIndex=0,finished=false,routeFull=false,engineState=null,d100State=null;
try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');
 if(s&&s.v===2){chapterIndex=Math.min(Math.max(s.chapter||0,0),CAMPAIGN.length-1);sceneIndex=Math.min(Math.max(s.scene||0,0),CAMPAIGN[chapterIndex].scenes.length-1);history=s.history||[];flags=s.flags||{};unlocked=s.unlocked||[];finished=!!s.finished;engineState=MR_ENGINE.createState(s.engine);d100State=MR_ENGINE_D100.createState(s.d100)}
 else{const o=JSON.parse(localStorage.getItem(OLD_SAVE)||'null');
  if(o){unlocked=o.unlocked||[];history=[];flags={};chapterIndex=0;sceneIndex=0;finished=false}
  localStorage.removeItem(OLD_SAVE)}}catch(e){}
const log=$('#action-log'),choices=$('#choice-list');
let toastTimer;const toast=m=>{const el=$('#toast');el.textContent=m;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2800)};
function save(){if(!engineState)engineState=MR_ENGINE.createState();if(!d100State)d100State=MR_ENGINE_D100.createState();try{localStorage.setItem(SAVE,JSON.stringify({v:2,chapter:chapterIndex,scene:sceneIndex,history,flags,unlocked,finished,engine:engineState,d100:d100State}))}catch(e){}}
function entry(title,sub,paras,kind='M'){const a=document.createElement('article');a.className='panel narrative narrative-entry';
 const top=document.createElement('div');top.className='narrative-top';
 const ic=document.createElement('div');ic.className='narrator-icon';ic.textContent=kind;
 const nm=document.createElement('div');nm.className='narrator-name';nm.textContent=title;
 const sm=document.createElement('small');sm.textContent=sub;nm.append(sm);top.append(ic,nm);a.append(top);
 paras.forEach(v=>{const p=document.createElement('p');p.textContent=v;a.append(p)});log.append(a);return a}
function chapter(){return CAMPAIGN[chapterIndex]}
function applyChapterImage(c){const art=$('#scene-art');if(!art)return;
 const img=c&&window.CHAPTER_IMAGES?window.CHAPTER_IMAGES[c.id]:null;
 if(img){art.classList.add('has-chapter-image');art.style.backgroundImage='url("'+img+'")';
  art.setAttribute('aria-label','Arte do capítulo: '+c.label+' — '+c.title)}
 else{art.classList.remove('has-chapter-image');art.style.backgroundImage='';
  art.setAttribute('aria-label','Ponte de madeira sobre um rio escuro coberto por neblina')}}
/* Retrato do Ino por cânone: prólogo = focinho (pré-cirurgia); cap. 1 em diante = nariz humano. */
const INO_PORTRAITS={focinho:'assets/ino-profile-focinho.svg?v=20261217-6',humano:'assets/ino-profile-20261214.svg?v=20261217-6'};
Object.values(INO_PORTRAITS).forEach(u=>{const i=new Image();i.src=u});
function applyInoPortrait(preSurgery){const el=$('.profile-art');if(!el)return;
 const kind=preSurgery?'focinho':'humano';
 if(el.dataset.portrait===kind)return;
 el.dataset.portrait=kind;
 el.style.backgroundImage='linear-gradient(180deg,rgba(8,10,12,.02),rgba(8,10,12,.38)),url("'+INO_PORTRAITS[kind]+'")';
 el.setAttribute('aria-label',preSurgery?'Retrato de Ino antes da cirurgia, com focinho suíno':'Retrato de Ino depois da cirurgia, com nariz humano')}
function renderChapterList(){const list=$('.session-list');if(!list)return;list.innerHTML='';
 CAMPAIGN.forEach((c,i)=>{const d=document.createElement('button');d.className='session chapter-item'+(i===chapterIndex?' active':'');
  d.innerHTML='<strong></strong><small></small>';d.querySelector('strong').textContent=c.label+' — '+c.title;
  d.querySelector('small').textContent=c.place;d.addEventListener('click',()=>{chapterIndex=i;sceneIndex=0;save();startChapter()});list.append(d)})}
function render(){const c=chapter(),s=c.scenes[sceneIndex];
 $('#chapter-title').textContent=c.title;$('#scene-meta').textContent=(c.label+' · '+c.age+' · '+c.place).toUpperCase();
 $('#scene-tag').textContent=s.tag;$('#scene-kicker').textContent=s.kicker;$('#scene-heading').textContent=s.heading;
 $('#scene-art').className='scene-art '+s.art;applyChapterImage(c);applyInoPortrait(c.id==='prologo');$('#choice-prompt').textContent=s.prompt;
 $('#choice-count').textContent='CENA '+(sceneIndex+1)+' DE '+c.scenes.length;
 $('#objective-title').textContent=s.objective;$('#objective-copy').textContent=s.objectiveCopy;
 const hs=$('#home-status');if(hs)hs.textContent=s.home;const gs=$('#group-status');if(gs)gs.textContent=s.group;
 if(s.condition)$('#ino-condition').textContent=s.condition;
 const total=CAMPAIGN.reduce((n,x)=>n+x.scenes.length,0);
 const done=CAMPAIGN.slice(0,chapterIndex).reduce((n,x)=>n+x.scenes.length,0)+sceneIndex;
 $('#chapter-progress').style.width=Math.round(done/total*100)+'%';
 $('#progress-label').textContent=c.label.toUpperCase()+' · '+(chapterIndex+1)+' DE '+CAMPAIGN.length+' CAPÍTULOS';
 const age=$('.level-row span:last-child');if(age)age.textContent=c.age;
 renderChapterList();renderPowers();renderSheet();
 choices.innerHTML='';
 s.choices.forEach((ch,i)=>{const b=document.createElement('button');b.className='choice-button';b.type='button';
  b.innerHTML='<span class="choice-number">0'+(i+1)+'</span><span class="choice-copy"><strong></strong><small></small></span><span class="choice-arrow">↗</span>';
  const tr=triggerFor(i);b.querySelector('strong').textContent=tr?tr.title:ch[0];b.querySelector('small').textContent=tr?tr.desc:ch[1];
  b.addEventListener('click',()=>choose(i));choices.append(b)})}
function renderPowers(){const intro=$('#powers-intro'),list=$('#power-list');if(!intro||!list)return;
 if(chapterIndex>=17){intro.textContent='A antecipação despertou no capítulo 17: Ino vê o futuro segundos antes de acontecer — um Sharingan instável. Cada uso rola o D10: número baixo traz problema, número alto ajuda — e cinco falhas críticas acumuladas matam Ino.';
  list.innerHTML='<div class="power-unknown"><span class="power-lock">◉</span><span><strong>Antecipação</strong><small>Categoria: defesa · D10 · Falhas críticas: '+(engineState?engineState.criticalFailures:0)+'/5</small></span><button class="send-btn" id="use-power" type="button">USAR 🎲</button></div><div class="power-unknown"><span class="power-lock">?</span><span><strong>Poder não descoberto</strong><small>Categoria: ataque · Bloqueado</small></span><span class="power-status">???</span></div>'}
 else{intro.textContent='Ino ainda não descobriu seus poderes. Novas habilidades poderão desbloquear ações especiais de ataque ou defesa.';
  list.innerHTML='<div class="power-unknown"><span class="power-lock">?</span><span><strong>Poder não descoberto</strong><small>Categoria: ataque · Bloqueado</small></span><span class="power-status">???</span></div><div class="power-unknown"><span class="power-lock">?</span><span><strong>Poder não descoberto</strong><small>Categoria: defesa · Bloqueado</small></span><span class="power-status">???</span></div>'}}
function renderSheet(){const c=chapter();
 const age=document.querySelector('.sheet-profile > div:nth-child(2) strong');if(age)age.textContent=c.age+' · '+c.place;
 const tr=$('#trakam-status'),sa=$('#sairon-status');
 if(tr)tr.textContent=chapterIndex<2?'Desconhecido':chapterIndex<10?'Companheiro':chapterIndex<15?'Companheiro · buscando o Bump':'Companheiro · Never Lands';
 if(sa)sa.textContent=chapterIndex<2?'Desconhecido':chapterIndex<7?'Companheiro':chapterIndex<10?'Sem memória · neve azul':'Luz azul · memória viva';
 const copy=document.querySelector('.modal-copy');
 if(copy){const powers=[];if(chapterIndex>=9)powers.push('feixe de luz do pergaminho');if(chapterIndex>=13)powers.push('dissolução em pontos de luz');if(chapterIndex>=17)powers.push('antecipação — ver o futuro segundos antes');if(chapterIndex>=19)powers.push('preço: cada uso apaga memórias');
  copy.textContent=powers.length?'Poderes confirmados até aqui: '+powers.join('; ')+'.':'Nenhum poder confirmado até este capítulo do livro.'}}
function startChapter(){log.innerHTML='';render();const c=chapter();
 entry('NARRAÇÃO · MYTHIRION RISE',c.label.toUpperCase()+' · CENA 1',c.scenes[0].text);
 window.scrollTo({top:0,behavior:'smooth'})}

const TRIGGERS={
 '0:0:0':{ending:'acolhido',title:'Ser acolhido pela família',desc:'Crescer com colo, casa e nome chamado com carinho.'},
 '1:2:0':{ending:'ladrao',title:'Roubar comida',desc:'Pegar a fruta que custa uma casa e sair correndo.'},
 '2:0:1':{ending:'pao',title:'Pegar o pão e correr',desc:'Aproveitar a briga dos irmãos e ficar com o pão.'},
 '3:4:1':{ending:'esquerda',title:'Ignorar a placa',desc:'Não limpar o musgo e seguir pela esquerda.'},
 '4:2:0':{ending:'triangulo',title:'Escolher um triângulo',desc:'Estender a mão pro triângulo obscuro, o que absorve.'},
 '5:1:1':{ending:'blord',title:'Atacar primeiro',desc:'Avançar contra a criatura sem pele.'},
 '6:0:0':{ending:'queda',title:'Pular da mão',desc:'Saltar da palma do Zeflyn antes que ela se feche.'},
 '10:2:0':{ending:'nome',title:'Não gravar nada',desc:'A gente lembra. Não precisa de pedra.'},
 '13:7:1':{ending:'eliminar',title:'Aceitar eliminar',desc:'Derrubar um pilar maligno, como o idoso ofereceu.'},
 '14:5:1':{ending:'propriedade',title:'Render-se a Cybergrad',desc:'Levantar as mãos e aceitar ser propriedade.'},
 '15:1:0':{ending:'papel',title:'Rasgar o papel',desc:'Destruir a frase ridícula e jogar no rio.'},
 '16:4:0':{ending:'olhos',title:'Abrir os olhos',desc:'Encarar a criatura em vez de se esconder dela.'},
 '17:9:0':{ending:'naoficar',title:'Escolher sumir',desc:'Não ficar. Ser ninguém.'},
 '20:7:2':{ending:'monstro',title:'Trakam vence a briga',desc:'O golpe acerta Shidda em cheio.'},
 '21:4:0':{ending:'aguas',title:'Ficar e lutar',desc:'Não remar. Enfrentar Letharg no gelo.'},
 '1:1:2':{ending:'capitao',flag:'capitao',title:'Aceitar a convocação',desc:'Lutar contra a própria cidade em troca de ser capitão.',msg:'Desvio registrado: Ino aceitou a convocação. A história continua — por enquanto.'},
 '9:1:2':{ending:'capitao',needs:'capitao',title:'Esconder o pergaminho e obedecer',desc:'Guardar o segredo do cativeiro e cumprir ordens.',msg:'Sem ter aceitado a convocação, esconder o pergaminho não abre caminho nenhum.'},
 '8:2:1':{ending:'corretor',title:'O tiro passa raspando',desc:'A silhueta se aproxima e Trakam reconhece o irmão antes do segundo tiro.'},
 '18:2:1':{ending:'bump',flag:'bump',title:'Pegar a garrafa',desc:'Guardar o Bump concentrado que Lupyter jogou aos pés de Lucky.',msg:'Desvio registrado: Ino pegou a garrafa. A história continua — por enquanto.'},
 '19:2:1':{ending:'bump',needs:'bump',title:'Beber pra lembrar',desc:'Beber o Bump buscando as memórias que o poder apagou.',msg:'Sem a garrafa, não há o que beber. O caminho continua fechado.'},
 '18:1:1':{ending:'tilt',title:'Aceitar a ordem do Observador',desc:'Eliminar o Tilt, como Lupyter disse que devia ser.'},
 '13:0:1':{ending:'frasco',title:'Não resistir',desc:'Ficar no frasco, onde ninguém rejeita um ponto de luz.'},
 '12:7:1':{ending:'substituir',title:'Escolher substituir',desc:'Aceitar a terceira opção do idoso e deixar de existir.'},
 '2:2:1':{ending:'ponte',title:'Ficar na ponte',desc:'Não ir com os irmãos. Ficar com os pedaços do único lar que teve.'}
};
function triggerFor(i){return TRIGGERS[chapterIndex+':'+sceneIndex+':'+i]}
function routeScenes(){const full=ENDINGS[route];if(routeFull||finished||!(window.ENDINGS_SHORT&&ENDINGS_SHORT[route]))return full.scenes;return ENDINGS_SHORT[route].scenes}
function startRoute(id,full){route=id;routeIndex=0;routeFull=!!full;log.innerHTML='';renderRoute();
 toast('Rota alternativa: '+ENDINGS[id].title)}
function renderRoute(){const e=ENDINGS[route],scenes=routeScenes(),s=scenes[routeIndex];
 $('#chapter-title').textContent=e.title;$('#scene-meta').textContent='FINAL ALTERNATIVO · '+e.theme.toUpperCase();
 $('#scene-tag').textContent=s.tag;$('#scene-kicker').textContent=s.kicker;$('#scene-heading').textContent=s.heading;
 $('#scene-art').className='scene-art '+s.art;applyChapterImage(null);
 const originChapter=Math.min(...Object.keys(TRIGGERS).filter(k=>TRIGGERS[k].ending===route).map(k=>+k.split(':')[0]),99);
 applyInoPortrait(originChapter===0);
 $('#choice-prompt').textContent='Final alternativo — um caminho que não aconteceu';
 $('#choice-count').textContent='CENA '+(routeIndex+1)+' DE '+scenes.length;
 const en=entry('FINAL ALTERNATIVO · '+e.title.toUpperCase(),'CENA '+(routeIndex+1),s.text);
 choices.innerHTML='';
 const last=routeIndex>=scenes.length-1;
 if(route==='tilt'&&routeIndex===1&&(routeFull||finished)){
  [['Matar o Tilt','Cumprir a função, depois de ouvir tudo.'],['Voltar atrás','Não cumprir a ordem do Observador.']].forEach((c,i)=>{
   const b=document.createElement('button');b.className='choice-button';b.type='button';
   b.innerHTML='<span class="choice-number">0'+(i+1)+'</span><span class="choice-copy"><strong></strong><small></small></span><span class="choice-arrow">↗</span>';
   b.querySelector('strong').textContent=c[0];b.querySelector('small').textContent=c[1];
   b.addEventListener('click',()=>{if(i===0){routeIndex++;renderRoute()}else{route=null;startChapter();toast('Ino voltou atrás. A história continua.')}});
   choices.append(b)});return}
 const b=document.createElement('button');b.className='send-btn';b.type='button';
 b.textContent=last?'ENCERRAR ESTE FINAL ✦':'CONTINUAR ↗';
 b.addEventListener('click',()=>{if(last)finishRoute();else{routeIndex++;renderRoute()}});
 choices.append(b);en.scrollIntoView({behavior:'smooth',block:'center'})}
function finishRoute(){const e=ENDINGS[route];
 if(!unlocked.includes(route))unlocked.push(route);save();
 choices.innerHTML='<div class="chapter-end"><span class="end-mark">✦</span><h3></h3><p></p><button class="send-btn" id="back-canon">VOLTAR À HISTÓRIA ↺</button></div>';
 choices.querySelector('h3').textContent='Final alternativo desbloqueado: '+e.title;
 choices.querySelector('p').textContent='Finais desbloqueados: '+unlocked.length+' de '+Object.keys(ENDINGS).length+'. '+(finished?'Versão completa liberada na aba Finais.':'Descubra o final completo: zere o jogo. A versão completa fica na aba Finais.')+' A história do livro continua esperando a escolha certa.';
 $('#back-canon').addEventListener('click',()=>{route=null;startChapter()});
 toast('Final desbloqueado: '+e.title)}
function choose(i){const c=chapter(),s=c.scenes[sceneIndex],ch=s.choices[i];
 const tr=triggerFor(i);
 if(tr&&i!==s.correct){
  history.push({chapter:c.label,scene:sceneIndex+1,choice:'Desvio: '+tr.title});save();
  if(tr.flag){flags[tr.flag]=true;save();entry('E SE FOSSE ASSIM?','UM CAMINHO QUE NÃO ACONTECEU',[tr.title+'. '+tr.desc,tr.msg],'!');toast(tr.msg);return}
  if(tr.needs&&!flags[tr.needs]){entry('E SE FOSSE ASSIM?','UM CAMINHO QUE NÃO ACONTECEU',[tr.title+'. '+tr.msg],'!');toast(tr.msg);return}
  startRoute(tr.ending);return}
 if(typeof s.correct==='number'&&i!==s.correct){
  history.push({chapter:c.label,scene:sceneIndex+1,choice:'Caminho errado: '+ch[0]});save();
  entry('E SE FOSSE ASSIM?','UM CAMINHO QUE NÃO ACONTECEU',[ch[0]+'. '+ch[2],'Esse caminho não se abre. A história continua esperando a escolha certa.'],'!');
  toast('Opção errada. A rota história continua esperando.');return}
 history.push({chapter:c.label,scene:sceneIndex+1,choice:ch[0]});
 entry('ESCOLHA DE INO',c.label.toUpperCase()+' · CENA '+(sceneIndex+1),[ch[0]+'. '+ch[1]],'I');
 entry('NARRAÇÃO · MYTHIRION RISE','CONSEQUÊNCIA',[ch[2]]);
 sceneIndex++;
 if(sceneIndex<c.scenes.length){save();render();const e=entry('NARRAÇÃO · MYTHIRION RISE','CENA '+(sceneIndex+1),c.scenes[sceneIndex].text);
  e.scrollIntoView({behavior:'smooth',block:'center'});toast('Cena concluída. A história continua.')}
 else finishChapter()}
function finishChapter(){const c=chapter();const last=chapterIndex>=CAMPAIGN.length-1;
 if(last)finished=true;save();
 choices.innerHTML='<div class="chapter-end"><span class="end-mark">✦</span><h3></h3><p></p>'+
  (last?'<button class="send-btn" id="restart-all">RECOMEÇAR A JORNADA ↺</button>'
       :'<button class="send-btn" id="next-chapter">PRÓXIMO CAPÍTULO ↗</button>')+'</div>';
 choices.querySelector('h3').textContent=last?'Você chegou ao último capítulo publicado.':c.label+' concluído.';
 choices.querySelector('p').textContent=last
  ?'Capítulo 21 — CORES FRIAS é o último postado no Wattpad. Você zerou o jogo: os finais completos foram liberados na aba Finais.'
  :'A rota história foi preservada. Suas escolhas ficaram registradas no diário.';
 $('#choice-prompt').textContent=last?'Fim do conteúdo publicado':'Capítulo concluído';
 $('#choice-count').textContent=(chapterIndex+1)+' DE '+CAMPAIGN.length+' CAPÍTULOS';
 const nb=$('#next-chapter');if(nb)nb.addEventListener('click',()=>{chapterIndex++;sceneIndex=0;save();startChapter()});
 const rb=$('#restart-all');if(rb)rb.addEventListener('click',()=>{chapterIndex=0;sceneIndex=0;history=[];save();startChapter()});
 choices.querySelector('.chapter-end').scrollIntoView({behavior:'smooth',block:'center'});
 toast(last?'Último capítulo publicado concluído.':'Capítulo concluído.')}
$('#send-action').addEventListener('click',()=>{const f=$('#player-action'),v=f.value.trim();
 if(!v){f.focus();toast('Escreva uma ação ou pensamento de Ino.');return}
 if(!d100State)d100State=MR_ENGINE_D100.createState();
 const r=MR_ENGINE_D100.freeAction(d100State,{character:'Ino',action:v,chapter:chapter().label,scene:sceneIndex+1,power:chapterIndex>=17?'Antecipação':null});
 if(!r.ok){toast('Ino morreu. Comece um novo jogo.');return}
 history.push({chapter:chapter().label,scene:sceneIndex+1,choice:'Ação livre: '+v+' (D100 '+r.context.roll+' — '+r.context.categoryLabel+')'});save();
 MR_DICE.roll(100,r.context.roll,r.context.categoryLabel).then(()=>r.context.extraordinaryPower?MR_DICE.roll(4,r.context.extraordinaryPower.roll,r.context.extraordinaryPower.success?'Sucesso no D4':'Falha no D4'):null).then(()=>{
 entry('AÇÃO LIVRE DE INO','D100 '+r.context.roll+' — '+r.context.categoryLabel.toUpperCase(),[v,r.narration],'I');f.value='';
 toast('D100: '+r.context.roll+' — '+r.context.categoryLabel);});
 if(r.context.dead){if(engineState)engineState.dead=true;save();
  choices.innerHTML='<div class="chapter-end"><span class="end-mark">✦</span><h3>Ino morreu.</h3><p>A ação livre cobrou o preço final. Os finais e conquistas desbloqueados continuam salvos.</p><button class="send-btn" id="death-restart2">NOVO JOGO ↺</button></div>';
  $('#death-restart2').addEventListener('click',()=>{chapterIndex=0;sceneIndex=0;history=[];flags={};finished=false;engineState=MR_ENGINE.createState();d100State=MR_ENGINE_D100.createState();save();startChapter()})}});
$('#sheet-open').addEventListener('click',()=>$('#sheet-modal').classList.add('open'));
$('#sheet-close').addEventListener('click',()=>$('#sheet-modal').classList.remove('open'));
$('#sheet-modal').addEventListener('click',e=>{if(e.target.id==='sheet-modal')e.currentTarget.classList.remove('open')});
document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const t=btn.dataset.target;
 if(t==='character')$('#sheet-modal').classList.add('open');
 else if(t==='journal')toast(history.length?history.slice(-6).map(h=>h.chapter+' cena '+h.scene+': '+h.choice).join(' · '):'As escolhas aparecerão no diário conforme a jornada avançar.');
 else if(t==='endings')openEndings();
 else if(t==='inventory')toast('Inventário narrativo: os itens aparecem conforme o livro os confirma.');
 else toast('Você está acompanhando a rota história de Ino.')}));
$('#new-session').addEventListener('click',()=>{if(confirm('Recomeçar a jornada desde o prólogo? O progresso salvo será apagado.')){
 chapterIndex=0;sceneIndex=0;history=[];save();startChapter()}});
document.addEventListener('click',e=>{const b=e.target.closest('#powers-toggle');if(!b)return;
 const c=$('#powers-content');const open=b.getAttribute('aria-expanded')==='true';
 b.setAttribute('aria-expanded',String(!open));c.hidden=open});

function openEndings(){const list=$('#endings-list'),note=$('#endings-note');if(!list)return;list.innerHTML='';
 note.textContent=finished?'Você zerou o jogo: os finais completos estão liberados. Toque num final desbloqueado para ler a versão completa.':'Finais desbloqueados: '+unlocked.length+' de '+Object.keys(ENDINGS).length+'. Durante a jornada você lê a versão sem spoiler. Descubra o final completo: zere o jogo.';
 Object.keys(ENDINGS).forEach(id=>{const e=ENDINGS[id],got=unlocked.includes(id);
  const d=document.createElement('div');
  const st=document.createElement('strong'),sp=document.createElement('span');
  st.textContent=got?e.title:'???';
  sp.textContent=got?(finished?'Final completo liberado — toque para ler.':'Desbloqueado · versão sem spoiler — toque para reler. Final completo ao zerar o jogo.'):'Ainda não descoberto. Uma escolha errada em algum capítulo abre este caminho.';
  d.append(st,sp);
  if(got){d.style.cursor='pointer';d.addEventListener('click',()=>{$('#endings-modal').classList.remove('open');startRoute(id,finished)})}
  list.append(d)});
 $('#endings-modal').classList.add('open')}
const ec=$('#endings-close');if(ec)ec.addEventListener('click',()=>$('#endings-modal').classList.remove('open'));
const em=$('#endings-modal');if(em)em.addEventListener('click',e=>{if(e.target.id==='endings-modal')e.currentTarget.classList.remove('open')});

document.addEventListener('click',e=>{if(e.target.id!=='use-power')return;
 if(!engineState)engineState=MR_ENGINE.createState();
 const r=MR_ENGINE.usePower(engineState,{character:'Ino',power:'Antecipação',chapter:chapter().label,scene:sceneIndex+1,authorized:chapterIndex>=17});
 if(!r.ok){toast(r.reason==='dead'?'Ino morreu. Comece um novo jogo.':'Poder indisponível.');return}
 save();renderPowers();
 MR_DICE.roll(10,r.context.roll,r.context.categoryLabel).then(()=>{
 entry('D10 · ANTECIPAÇÃO','ROLAGEM '+r.context.roll+' — '+r.context.categoryLabel.toUpperCase(),[r.narration],'✧');
 toast('D10: '+r.context.roll+' — '+r.context.categoryLabel);});
 if(r.context.dead){choices.innerHTML='<div class="chapter-end"><span class="end-mark">✦</span><h3>Ino morreu.</h3><p>Cinco falhas críticas cobraram o preço final. Os finais desbloqueados continuam salvos.</p><button class="send-btn" id="death-restart">NOVO JOGO ↺</button></div>';
  $('#death-restart').addEventListener('click',()=>{chapterIndex=0;sceneIndex=0;history=[];flags={};finished=false;engineState=MR_ENGINE.createState();d100State=MR_ENGINE_D100.createState();save();startChapter()})}});
const start=$('#start-canon'),newGame=$('#new-game'),saveNote=$('#save-note');
function enterGame(){$('#campaign-intro').hidden=true;$('#game-workspace').hidden=false;startChapter()}
if(start){const hasSave=chapterIndex>0||sceneIndex>0||history.length>0;
 if(hasSave){start.querySelector('span').textContent='CONTINUAR JOGO SALVO';
  if(newGame)newGame.hidden=false;
  if(saveNote){saveNote.hidden=false;saveNote.textContent='Jogo salvo: '+CAMPAIGN[chapterIndex].label+' — '+CAMPAIGN[chapterIndex].title+', cena '+(sceneIndex+1)+'. Novo jogo apaga o progresso da história (os finais desbloqueados ficam).'}}
 start.addEventListener('click',()=>{enterGame();toast(hasSave?'Jogo salvo carregado.':'Rota prólogo ao capítulo 21, último postado no Wattpad.')});
 if(newGame)newGame.addEventListener('click',()=>{if(!confirm('Começar um novo jogo desde o prólogo? O progresso salvo da história será apagado. Os finais desbloqueados ficam.'))return;
  chapterIndex=0;sceneIndex=0;history=[];flags={};route=null;routeIndex=0;save();enterGame();toast('Novo jogo: a jornada de Ino recomeça no prólogo.')})}
})();
