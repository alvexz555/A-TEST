(()=>{
const $=s=>document.querySelector(s);
const chapters=[
 {tag:'RIWONDA · AOS 14 ANOS',kicker:'A SEGUNDA GUERRA ALIENÍGENA',heading:'O céu se abriu',objective:'Atravessar o caos',objectiveCopy:'A guerra transforma a cidade. Ino precisa encontrar uma rota segura em meio à destruição.',home:'Ruas de Riwonda',group:'Sozinho',trakam:'Não encontrado',sairon:'Não encontrado',art:'scene-smoke',prompt:'O que Ino deve fazer para sobreviver ao início da destruição?',correct:2,text:[
  'Quando Ino completou 14 anos, já sabia que jamais seria aceito. Foi então que o céu se abriu para o horror.',
  'Luzes verdes e azuis rasgaram a noite. Explosões ecoaram entre prédios, e a natureza se despedaçou. Toxinas se espalharam, espécies se transformaram em aberrantes híbridos, e alimentos pulsavam como se tivessem veias.',
  'Folhas se moviam sozinhas, e criaturas surgiam das sombras dos becos esquecidos. O mundo conhecido deixava de existir diante de seus olhos.'
 ],choices:[
  ['Acompanhar as luzes no céu','Parar para observar o que está acontecendo acima da cidade.','AÇÃO INCORRETA: Ino perde tempo exposto em meio às explosões. A destruição continua se espalhando.'],
  ['Investigar as criaturas nos becos','Aproximar-se das criaturas para entender o que está acontecendo.','AÇÃO INCORRETA: Ino se aproxima de uma área perigosa sem saber o que há nela. Precisa recuar.'],
  ['Procurar abrigo e uma rota de fuga','Sair da área aberta e buscar proteção entre as estruturas da cidade.','AÇÃO CORRETA: Ino evita permanecer exposto e consegue atravessar o primeiro momento de caos. Os acontecimentos descritos no livro continuam preservados.']
 ]},
 {tag:'RIWONDA · SOB O CÉU',kicker:'OS OLHOS DO CÉU',heading:'Algo observa',objective:'Reagir à presença',objectiveCopy:'Uma presença invisível parece observar Ino. Ela não se revela nem intervém.',home:'Ruas de Riwonda',group:'Sozinho',trakam:'Não encontrado',sairon:'Não encontrado',art:'scene-smoke',prompt:'Como Ino deve reagir à sensação de estar sendo observado?',correct:1,text:[
  'Em meio ao caos, Ino sentiu algo impossível de ignorar, como se o próprio céu estivesse observando. Um peso silencioso, uma presença invisível que gravou em sua mente a certeza de que nada naquele mundo seria igual outra vez.',
  'Mesmo em meio à destruição, Ino soube que não pertencia a lugar algum: nem aos humanos, nem aos porkidios, nem sequer ao mundo que queimava ao seu redor.',
  'A sensação permaneceu gravada em sua mente, como se os olhos do céu tivessem marcado cada pensamento, prontos para voltar a observá-lo anos depois.'
 ],choices:[
  ['Tentar localizar e confrontar a presença','Ino procura uma forma de alcançar aquilo que parece observá-lo.','AÇÃO INCORRETA: a presença não tem forma visível nem responde. Ino se expõe sem obter respostas.'],
  ['Manter-se alerta e continuar','Ino reconhece o perigo, mas não tenta enfrentar algo que não compreende.','AÇÃO CORRETA: a presença não se revela nem intervém. A sensação fica gravada na memória de Ino, como no relato original.'],
  ['Ignorar completamente a sensação','Ino decide agir como se nada estivesse acontecendo.','AÇÃO INCORRETA: Ino tenta afastar a sensação e perde a atenção ao ambiente perigoso. A presença continua ali.']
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
 if(!box){box=document.createElement('div');box.id='choice-feedback';box.setAttribute('role','status');box.style.cssText='margin:12px 0;padding:14px 16px;border:1px solid #8d3434;background:#241316;color:#ffd9d9;border-radius:8px;font-weight:700;';choices.parentNode.insertBefore(box,choices);}
 box.textContent=message;box.style.borderColor=correct?'#477d5c':'#8d3434';box.style.background=correct?'#10251a':'#241316';box.style.color=correct?'#d7ffe2':'#ffd9d9';box.hidden=false;
 clearTimeout(feedbackTimer);if(correct)feedbackTimer=setTimeout(()=>{box.hidden=true;},1800);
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
  b.querySelector('strong').textContent=c[0];b.querySelector('small').textContent=c[1];b.addEventListener('click',()=>choose(i));choices.append(b);
 });
}
function choose(i){
 const s=chapters[index],c=s.choices[i];
 if(i!==s.correct){showFeedback('OPÇÃO ERRADA · '+c[2],false);return;}
 showFeedback('OPÇÃO CORRETA · Ino conseguiu agir da maneira adequada.',true);
 entry('ESCOLHA DE INO','AÇÃO CORRETA',[c[0]+'. '+c[1]],'I');
 entry('NARRAÇÃO · MYTHIRION RISE','CONSEQUÊNCIA',[c[2]]);
 index++;
 if(index<chapters.length){render();entry('NARRAÇÃO · MYTHIRION RISE','CENA '+(index+1)+' · INO, 14 ANOS',chapters[index].text);window.scrollTo({top:0,behavior:'smooth'});}
 else finish();
}
function finish(){
 choices.innerHTML='<div class="chapter-end"><span class="end-mark">✦</span><h3>O peso da diferença...</h3><p>Ino atravessou os acontecimentos da segunda guerra alienígena. A rota canônica segue para R2000, quando ele tenta encontrar um lugar no mundo.</p><button class="send-btn" id="to-chapter-two">CONTINUAR · CAPÍTULO II ↗</button></div>';
 $('#choice-prompt').textContent='Capítulo I concluído';$('#choice-count').textContent='CAPÍTULO CONCLUÍDO';
 $('#objective-title').textContent='A jornada continua';$('#objective-copy').textContent='O próximo registro acompanha Ino aos dezesseis anos, em R2000.';
 $('#chapter-progress').style.width='100%';$('#progress-label').textContent='CAPÍTULO I · CONCLUÍDO';
 $('#to-chapter-two').addEventListener('click',showChapterTwo);
}
function showChapterTwo(){
 $('#game-workspace').hidden=true;$('#campaign-intro').hidden=false;
 $('.intro-kicker').textContent='MYTHIRION RISE · UNIVERSO DE ESCUDO QUEBRADO';
 $('.intro-label').textContent='CAMPANHA NARRATIVA · CAPÍTULO II';
 $('.intro-copy h1').textContent='O peso dos sonhos...';
 $('.intro-lead').textContent='RIWONDA · R2000 · INO, 16 ANOS';
 const ps=$('.intro-copy').querySelectorAll(':scope > p:not(.intro-lead):not(.intro-note)');
 ps[0].textContent='Depois de uma vida marcada pela rejeição, Ino tenta encontrar um lugar no mundo. Sem família, sem amigos e sem trabalho, a Ponte das Luzes tornou-se seu único abrigo.';
 ps[1].textContent='Há cinco dias ele não come. Seu aniversário de dezessete anos se aproxima, e naquela noite adormece imaginando uma vida diferente: comida, trabalho, amigos e um lugar onde seu nome importe.';
 $('.intro-copy blockquote').textContent='“Quando acordasse, a ponte ainda estaria ali. O mundo, não...”';
 $('.intro-art-top').textContent='REGISTRO 002 · R2000';$('.intro-art-caption small').textContent='PONTE DAS LUZES';$('.intro-art-caption strong').textContent='O último abrigo de Ino';
 $('.intro-start span').textContent='CONTINUAR PARA O CAPÍTULO III';
 $('#start-canon').dataset.stage='chapter3';window.scrollTo({top:0,behavior:'smooth'});
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('#start-canon');if(!btn)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(btn.dataset.stage==='chapter3'){
  $('#campaign-intro').hidden=true;$('#game-workspace').hidden=false;
  $('#chapter-title').textContent='O peso da fome...';$('#scene-meta').textContent='CAPÍTULO III · RIWONDA · INO, 16 ANOS';
  $('#ino-condition').textContent='Faminto · sem moradia';
  const age=$('.level-row span:last-child');if(age)age.textContent='16 anos · R2000';
  const session=$('.session-list .session strong');if(session)session.textContent='O peso da fome...';
  const sessionSub=$('.session-list .session small');if(sessionSub)sessionSub.textContent='Capítulo III · Ponte das Luzes';
  return;
 }
 index=0;$('#campaign-intro').hidden=true;$('#game-workspace').hidden=false;log.innerHTML='';
 $('#player-action').placeholder='Registre uma percepção ou pensamento de Ino...';
 render();entry('NARRAÇÃO · MYTHIRION RISE','CENA 1 · INO, 14 ANOS',chapters[0].text);
 window.scrollTo({top:0,behavior:'smooth'});
},true);
})();