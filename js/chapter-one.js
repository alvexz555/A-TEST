(()=>{
const $=s=>document.querySelector(s);
const chapters=[
 {tag:'RIWONDA · AOS 14 ANOS',kicker:'A SEGUNDA GUERRA ALIENÍGENA',heading:'O céu se abriu',objective:'Atravessar o caos',objectiveCopy:'A guerra transforma a cidade. Ino precisa encontrar uma rota segura em meio à destruição.',home:'Ruas de Riwonda',group:'Sozinho',trakam:'Não encontrado',sairon:'Não encontrado',art:'scene-smoke',prompt:'O que Ino deve fazer para sobreviver ao início da destruição?',correct:2,text:[
  'Quando Ino completou 14 anos, já sabia que jamais seria aceito. Foi então que o céu se abriu para o horror.',
  'Luzes verdes e azuis rasgaram a noite. Explosões ecoaram entre prédios, e a natureza se despedaçou. Toxinas se espalharam, espécies se transformaram em aberrantes híbridos, e alimentos pulsavam como se tivessem veias.',
  'Folhas se moviam sozinhas, e criaturas surgiam das sombras dos becos esquecidos. O mundo conhecido deixava de existir diante de seus olhos.'
 ],choices:[
  ['Acompanhar as luzes no céu','Parar para observar o que está acontecendo acima da cidade.','Ino hesita por um instante. As explosões se aproximam e ele precisa abandonar aquela área às pressas.'],
  ['Investigar as criaturas nos becos','Aproximar-se das criaturas para entender o que está acontecendo.','O beco está tomado por criaturas desconhecidas. Ino recua antes que elas percebam sua presença.'],
  ['Procurar abrigo e uma rota de fuga','Sair da área aberta e buscar proteção entre as estruturas da cidade.','Ino corre até encontrar abrigo entre as estruturas da cidade. As explosões continuam ao longe. Quando tenta recuperar o fôlego, percebe uma sensação estranha: como se algo, muito acima dele, estivesse observando.']
 ]},
 {tag:'RIWONDA · SOB O CÉU',kicker:'OS OLHOS DO CÉU',heading:'Algo observa',objective:'Reagir à presença',objectiveCopy:'Uma presença invisível parece observar Ino. Ela não se revela nem intervém.',home:'Ruas de Riwonda',group:'Sozinho',trakam:'Não encontrado',sairon:'Não encontrado',art:'scene-smoke',prompt:'Como Ino deve reagir à sensação de estar sendo observado?',correct:1,text:[
  'Em meio ao caos, Ino sentiu algo impossível de ignorar, como se o próprio céu estivesse observando. Um peso silencioso, uma presença invisível que gravou em sua mente a certeza de que nada naquele mundo seria igual outra vez.',
  'Mesmo em meio à destruição, Ino soube que não pertencia a lugar algum: nem aos humanos, nem aos porkidios, nem sequer ao mundo que queimava ao seu redor.',
  'A sensação permaneceu gravada em sua mente, como se os olhos do céu tivessem marcado cada pensamento, prontos para voltar a observá-lo anos depois.'
 ],choices:[
  ['Tentar localizar e confrontar a presença','Ino procura uma forma de alcançar aquilo que parece observá-lo.','Ino procura entre os destroços, mas não encontra nada. A sensação permanece, sem revelar de onde vem.'],
  ['Manter-se alerta e continuar','Ino reconhece o perigo, mas não tenta enfrentar algo que não compreende.','Ino decide não enfrentar aquilo que não consegue compreender. Mantém-se alerta e segue em frente. A presença não se revela, mas aquela sensação fica gravada em sua memória. Anos depois, os olhos do céu voltariam.'],
  ['Ignorar completamente a sensação','Ino decide agir como se nada estivesse acontecendo.','Ino tenta ignorar a sensação, mas o desconforto não desaparece. Por um instante, perde a atenção ao que acontece ao redor.']
 ]}
];
let index=0,feedbackTimer;
const log=$('#action-log'),choices=$('#choice-list');
function entry(title,sub,paras,kind='M'){
 const a=document.createElement('article');a.className='panel narrative narrative-entry';
 const top=document.createElement('div');top.className='narrative-top';
 const ic=document.createElement('div');ic.className='narrator-icon';ic.textContent=kind;
 const nm=document.createElement('div');nm.className='narrator-name';nm.textContent=title;
 const sm=document.createElement('small');sm.textContent=sub;nm.append(sm);top.append(ic,nm);a.append(top);
 paras.forEach(v=>{const p=document.createElement('p');p.textContent=v;a.append(p)});log.append(a);
}
function showFeedback(message,correct=false){
 let box=$('#choice-feedback');
 if(!box){box=document.createElement('div');box.id='choice-feedback';box.className='choice-feedback';box.setAttribute('role','status');choices.parentNode.insertBefore(box,choices);}
 box.className='choice-feedback'+(correct?' success':'');box.textContent=message;box.hidden=false;
 clearTimeout(feedbackTimer);
}
function render(){
 const s=chapters[index];
 $('#chapter-title').textContent='O peso da diferença...';$('#scene-meta').textContent='CAPÍTULO I · INO, 14 ANOS · RIWONDA';
 $('#scene-tag').textContent=s.tag;$('#scene-kicker').textContent=s.kicker;$('#scene-heading').textContent=s.heading;$('#scene-art').className='scene-art '+s.art;
 $('#choice-prompt').textContent=s.prompt;$('#choice-count').textContent='CENA '+(index+1)+' DE '+chapters.length;
 const feedback=$('#choice-feedback');if(feedback)feedback.hidden=true;
 $('#objective-title').textContent=s.objective;$('#objective-copy').textContent=s.objectiveCopy;
 $('#home-status').textContent=s.home;$('#group-status').textContent=s.group;$('#trakam-status').textContent=s.trakam;$('#sairon-status').textContent=s.sairon;
 $('#ino-condition').textContent='Sobrevivente · segunda guerra alienígena';
 const age=$('.level-row span:last-child');if(age)age.textContent='14 anos · segunda guerra';
 const note=$('.profile-note');if(note)note.textContent='Sobreviveu à rejeição dos dois povos. Aos 14 anos, presencia a segunda guerra alienígena.';
 const session=$('.session-list .session strong');if(session)session.textContent='O peso da diferença...';
 const sessionSub=$('.session-list .session small');if(sessionSub)sessionSub.textContent='Capítulo I · Origens de Ino';
 const sheetAge=$('.sheet-profile > div:nth-child(2) strong');if(sheetAge)sheetAge.textContent='14 anos · Riwonda';
 $('#chapter-progress').style.width=((index+1)/chapters.length*100)+'%';$('#progress-label').textContent='CAPÍTULO I · EM ANDAMENTO';
 choices.innerHTML='';
 s.choices.forEach((c,i)=>{
  const b=document.createElement('button');b.className='choice-button';b.type='button';
  b.innerHTML='<span class="choice-number">0'+(i+1)+'</span><span class="choice-copy"><strong></strong><small></small></span><span class="choice-arrow">↗</span>';
  b.querySelector('strong').textContent=c[0];b.querySelector('small').textContent=c[1];b.addEventListener('click',e=>choose(i,e.currentTarget));choices.append(b);
 });
}
function choose(i,button){
 const s=chapters[index],c=s.choices[i];
 if(i!==s.correct){showFeedback('OPÇÃO ERRADA · '+c[2],false);return;}
 [...choices.querySelectorAll('button')].forEach(b=>b.disabled=true);
 button.classList.add('is-correct');
 showFeedback('✓ ESCOLHA CERTA · '+c[0]+'\n'+ 'A história continua...',true);
 clearTimeout(feedbackTimer);
 feedbackTimer=setTimeout(()=>{
  index++;
  if(index<chapters.length){
   // A nova cena substitui o registro anterior: não carregar a consequência da cena 1 para a cena 2.
   log.innerHTML='';
   render();
   entry('NARRAÇÃO · MYTHIRION RISE','CENA '+(index+1)+' · INO, 14 ANOS',chapters[index].text);
   const next=log.querySelector('.narrative-entry:last-child');
   if(next)next.scrollIntoView({behavior:'smooth',block:'center'});
  }else{
   entry('NARRAÇÃO · MYTHIRION RISE','DESFECHO', [c[2]]);
   finish();
   const end=choices.querySelector('.chapter-end');
   if(end)end.scrollIntoView({behavior:'smooth',block:'center'});
  }
 },850);
}
function finish(){
 choices.innerHTML='<div class="chapter-end"><span class="end-mark">✦</span><h3>Capítulo I concluído</h3><p>O peso da diferença...<br><br>Por enquanto, a jornada de Ino termina aqui. Novos capítulos serão adicionados futuramente.</p></div>';
 $('#choice-prompt').textContent='Capítulo I concluído';$('#choice-count').textContent='FIM DO CONTEÚDO DISPONÍVEL';
 $('#objective-title').textContent='Fim do capítulo';$('#objective-copy').textContent='Esta é a última parte disponível da campanha por enquanto.';
 $('#chapter-progress').style.width='100%';$('#progress-label').textContent='CAPÍTULO I · CONCLUÍDO';
}
document.addEventListener('click',e=>{
 const powerButton=e.target.closest('#powers-toggle');
 if(powerButton){
  const content=document.querySelector('#powers-content');
  const expanded=powerButton.getAttribute('aria-expanded')==='true';
  powerButton.setAttribute('aria-expanded',String(!expanded));
  content.hidden=expanded;
 }
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('#start-canon');if(!btn)return;
 e.preventDefault();e.stopImmediatePropagation();
 index=0;$('#campaign-intro').hidden=true;$('#game-workspace').hidden=false;log.innerHTML='';
 $('#player-action').placeholder='Registre uma percepção ou pensamento de Ino...';
 render();entry('NARRAÇÃO · MYTHIRION RISE','CENA 1 · INO, 14 ANOS',chapters[0].text);
 window.scrollTo({top:0,behavior:'smooth'});
},true);
})();