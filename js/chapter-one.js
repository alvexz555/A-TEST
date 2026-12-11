(()=>{
const $=s=>document.querySelector(s);
const chapters=[
{tag:'LABORATÓRIO · RIWONDA',kicker:'O PRIMEIRO REGISTRO',heading:'Um nascimento diferente',objective:'O início de Ino',objectiveCopy:'Um bebê nasce sem nariz e é abandonado pela própria família.',home:'Desconhecido',group:'Nenhum',trakam:'Não encontrado',sairon:'Não encontrado',art:'scene-fog',prompt:'O que marca os primeiros instantes de Ino?',text:[
'Quando Ino ainda era um bebê, sua aparência era quase humana, mas não tinha nariz. Aquela diferença bastou para que sua própria família o abandonasse.',
'Ele se tornou o primeiro nascimento sem nariz registrado em Riwonda. Ainda não podia compreender o que havia acontecido, mas sua vida já começava marcada pela rejeição.'
],choices:[
['Perceber as vozes','O mundo chega até Ino em sons que ele ainda não consegue compreender.','As vozes continuam ao redor do bebê. O abandono permanece como o primeiro fato de sua história.'],
['Sentir o toque e a ausência','A experiência é apresentada pela percepção limitada de um recém-nascido.','Ino ainda não entende o que perdeu. Sua condição, porém, já o torna diferente de todos ao redor.'],
['Permanecer em silêncio','O bebê não tem como questionar o que fizeram com ele.','O silêncio acompanha o início de sua vida. O registro de seu nascimento permanece como uma anomalia em Riwonda.']]},
{tag:'LABORATÓRIO · EXPERIMENTO',kicker:'DNA HUMANO E PORKIDIO',heading:'Uma mutação tardia',objective:'A transformação genética',objectiveCopy:'O experimento altera o corpo de Ino em etapas. As mudanças não podem ser evitadas na rota canônica.',home:'Laboratório',group:'Nenhum',trakam:'Não encontrado',sairon:'Não encontrado',art:'scene-broken',prompt:'Qual aspecto da transformação chama a atenção?',text:[
'Com alguns dias, seu nariz humano se regenerou. Seu início de vida fazia parte de um experimento cruel: misturaram seu DNA humano com o DNA porkidio, uma raça de porcos mutantes criada em laboratório.',
'Naquele tempo, os porkidios não tinham inteligência, apenas deformações físicas. Uma semana depois, o DNA porkidio sofreu uma mutação tardia, e a carne do rosto de Ino se moldou em um focinho suíno.',
'Ino se tornou uma anomalia viva: um ser que não pertencia a nenhum mundo.'
],choices:[
['Observar a mudança no rosto','A transformação física é o centro desta lembrança.','O nariz humano que havia se regenerado dá lugar ao focinho suíno. A mutação tardia se completa.'],
['Perceber o ambiente do laboratório','A atenção se volta para o lugar onde o experimento aconteceu.','O laboratório permanece como cenário de uma experiência cruel. O resultado genético de Ino não muda.'],
['Sentir a diferença no próprio corpo','A cena acompanha a transformação pela percepção de Ino.','O corpo de Ino carrega a mistura humana e porkidia, sem que ele tenha escolhido isso.']]},
{tag:'LABORATÓRIO · SAÍDA',kicker:'UMA MENTE QUE DESPERTA',heading:'Antes do tempo',objective:'Encontrar uma saída',objectiveCopy:'O desenvolvimento neural acelerado faz Ino perceber o ambiente muito antes do esperado.',home:'Laboratório',group:'Nenhum',trakam:'Não encontrado',sairon:'Não encontrado',art:'scene-fog',prompt:'O que Ino percebe primeiro?',text:[
'Desde o nascimento, algo em seu cérebro se desenvolvia rápido demais. O DNA alterado acelerou suas conexões neurais, fazendo sua mente despertar muito antes do esperado.',
'Enquanto outros bebês mal compreendiam o mundo ao redor, Ino percebia olhares de repulsa, vozes sussurradas e portas se fechando. Não entendia tudo, mas entendia o suficiente.',
'Foi assim que, ainda muito pequeno, encontrou uma saída aberta no laboratório onde havia sido abandonado. Fugiu ainda bebê.'
],choices:[
['Seguir as vozes','Ino tenta compreender os sons que se repetem ao redor.','As vozes e os sussurros revelam que aquele lugar não o acolhe. A saída aberta se torna uma possibilidade.'],
['Observar as portas','O bebê percebe movimentos e caminhos no ambiente.','Entre portas que se fecham, uma saída permanece aberta. Ino consegue escapar ainda muito pequeno.'],
['Buscar a abertura','A atenção se volta para a única passagem que não está fechada.','Ino encontra a saída aberta e foge do laboratório. O acontecimento canônico permanece o mesmo.']]},
{tag:'RUAS DE RIWONDA',kicker:'ENTRE DOIS POVOS',heading:'Sem lugar onde caber',objective:'Sobreviver nas ruas',objectiveCopy:'Humanos rejeitam o sangue porkidio de Ino; porkidios o rejeitam por parecer humano demais.',home:'Ruas de Riwonda',group:'Sozinho',trakam:'Não encontrado',sairon:'Não encontrado',art:'scene-river',prompt:'Como Ino atravessa os olhares da cidade?',text:[
'Ao longo dos anos, Ino desenvolveu um intelecto afiado, resultado da reconstrução genética que o tornava mais que humano, mas também menos aceito.',
'Os humanos o julgavam por carregar sangue porkidio. Os porkidios o rejeitavam por parecer humano demais. Os olhares eram iguais dos dois lados: desconfiança, desprezo e silêncio.',
'Desde cedo, aprendeu que não havia lugar onde coubesse inteiro. Entre prédios orgânicos e mercados caóticos, crianças corriam desviando de frutas e vegetais deformados, frutos de experimentos mal explicados e do descaso do governo.',
'Ino nunca teve amigos. Cresceu comendo lixo e furtando o que podia. Seu corpo pequeno e ágil permitia que roubasse dos porkidios sem ser visto.'
],choices:[
['Evitar os olhares','Ino tenta atravessar a cidade sem chamar atenção.','A rejeição continua dos dois lados. Ino aprende a sobreviver sem encontrar um lugar onde pertença.'],
['Observar os mercados','A atenção se volta aos alimentos deformados e ao caos das ruas.','Os mercados revelam os efeitos dos experimentos e do descaso do governo. Ino continua sobrevivendo com o que consegue.'],
['Usar a agilidade para sobreviver','Ino se concentra na habilidade que desenvolveu nas ruas.','Seu corpo pequeno e ágil o ajuda a furtar alimentos dos porkidios sem ser visto.']]},
{tag:'RIWONDA · AOS 14 ANOS',kicker:'A SEGUNDA GUERRA ALIENÍGENA',heading:'O céu se abriu',objective:'Atravessar o caos',objectiveCopy:'A guerra transforma a cidade e espalha toxinas. Ino presencia o mundo mudar.',home:'Ruas de Riwonda',group:'Sozinho',trakam:'Não encontrado',sairon:'Não encontrado',art:'scene-smoke',prompt:'O que domina a percepção de Ino durante a guerra?',text:[
'Quando Ino completou 14 anos, já sabia que jamais seria aceito. Foi então que o céu se abriu para o horror.',
'Luzes verdes e azuis rasgaram a noite. Explosões ecoaram entre prédios, e a natureza se despedaçou. Toxinas se espalharam, espécies se transformaram em aberrantes híbridos, e alimentos pulsavam como se tivessem veias.',
'Folhas se moviam sozinhas, e criaturas surgiam das sombras dos becos esquecidos. O mundo conhecido deixava de existir diante de seus olhos.'
],choices:[
['Acompanhar as luzes no céu','As luzes verdes e azuis rasgam a noite acima da cidade.','As luzes e explosões marcam o início da transformação de Riwonda.'],
['Observar a natureza','Ino presencia plantas, alimentos e espécies mudarem de forma.','A natureza se torna irreconhecível. Toxinas se espalham e surgem híbridos aberrantes.'],
['Procurar abrigo entre os prédios','Ino tenta atravessar a destruição sem ser atingido.','A guerra transforma o ambiente ao redor. Ino sobrevive, mas nada permanece igual.']]},
{tag:'RIWONDA · SOB O CÉU',kicker:'OS OLHOS DO CÉU',heading:'Algo observa',objective:'A presença permanece',objectiveCopy:'Uma força invisível observa Ino. Não intervém, mas deixa uma marca que retornará anos depois.',home:'Ruas de Riwonda',group:'Sozinho',trakam:'Não encontrado',sairon:'Não encontrado',art:'scene-smoke',prompt:'Como Ino reage à presença?',text:[
'Em meio ao caos, Ino sentiu algo impossível de ignorar, como se o próprio céu estivesse observando. Um peso silencioso, uma presença invisível que gravou em sua mente a certeza de que nada naquele mundo seria igual outra vez.',
'Mesmo em meio à destruição, Ino soube que não pertencia a lugar algum: nem aos humanos, nem aos porkidios, nem sequer ao mundo que queimava ao seu redor. Era algo à parte, uma sombra que caminharia sozinha, carregando o peso de ser diferente.',
'A sensação permaneceu gravada em sua mente, como se os olhos do céu tivessem marcado cada pensamento, prontos para voltar a observá-lo anos depois.'
],choices:[
['Olhar para o céu','Ino tenta localizar aquilo que parece observá-lo.','A presença não se revela nem intervém. A sensação, porém, fica gravada na memória de Ino.'],
['Permanecer atento ao redor','Ino sente que há algo além da destruição visível.','A presença continua invisível. Ino carrega a certeza de que o mundo mudou para sempre.'],
['Tentar ignorar a sensação','Ino procura continuar vivo apesar do peso inexplicável.','A presença não desaparece de sua memória. Seus olhos invisíveis parecem destinados a voltar.']]}
];
let index=0,stage=0;
const log=$('#action-log'),choices=$('#choice-list');
function entry(title,sub,paras,kind='M'){
 const a=document.createElement('article');a.className='panel narrative narrative-entry';
 const top=document.createElement('div');top.className='narrative-top';const ic=document.createElement('div');ic.className='narrator-icon';ic.textContent=kind;
 const nm=document.createElement('div');nm.className='narrator-name';nm.textContent=title;const sm=document.createElement('small');sm.textContent=sub;nm.append(sm);top.append(ic,nm);a.append(top);
 paras.forEach(v=>{const p=document.createElement('p');p.textContent=v;a.append(p)});log.append(a);
}
function render(){
 const s=chapters[index];$('#chapter-title').textContent='O peso da diferença...';$('#scene-meta').textContent='CAPÍTULO I · ORIGENS DE INO · RIWONDA';
 $('#scene-tag').textContent=s.tag;$('#scene-kicker').textContent=s.kicker;$('#scene-heading').textContent=s.heading;$('#scene-art').className='scene-art '+s.art;
 $('#choice-prompt').textContent=s.prompt;$('#choice-count').textContent='CENA '+(index+1)+' DE '+chapters.length;
 $('#objective-title').textContent=s.objective;$('#objective-copy').textContent=s.objectiveCopy;
 $('#home-status').textContent=s.home;$('#group-status').textContent=s.group;$('#trakam-status').textContent=s.trakam;$('#sairon-status').textContent=s.sairon;
 $('#ino-condition').textContent=index<3?'Bebê · experimento genético':index<4?'Sobrevivente · rejeitado':'Sobrevivente · guerra';
 const age=$('.level-row span:last-child');if(age)age.textContent=index<3?'Bebê · primeiros dias':index<4?'Infância · Riwonda':'14 anos · segunda guerra';
 const note=$('.profile-note');if(note)note.textContent=index<3?'Um bebê marcado por um experimento genético.':index<4?'Cresceu entre a rejeição de humanos e porkidios.':'Aos 14 anos, presencia a segunda guerra alienígena.';
 const session=$('.session-list .session strong');if(session)session.textContent='O peso da diferença...';
 const sessionSub=$('.session-list .session small');if(sessionSub)sessionSub.textContent='Capítulo I · Origens de Ino';
 const sheetAge=$('.sheet-profile > div:nth-child(2) strong');if(sheetAge)sheetAge.textContent=index<3?'Bebê · primeiros dias':index<4?'Infância · Riwonda':'14 anos · Riwonda';
 $('#chapter-progress').style.width=((index+1)/chapters.length*100)+'%';$('#progress-label').textContent='CAPÍTULO I · EM ANDAMENTO';
 choices.innerHTML='';s.choices.forEach((c,i)=>{const b=document.createElement('button');b.className='choice-button';b.type='button';b.innerHTML='<span class="choice-number">0'+(i+1)+'</span><span class="choice-copy"><strong></strong><small></small></span><span class="choice-arrow">↗</span>';b.querySelector('strong').textContent=c[0];b.querySelector('small').textContent=c[1];b.addEventListener('click',()=>choose(i));choices.append(b)});
}
function choose(i){
 const s=chapters[index],c=s.choices[i];entry('ESCOLHA DE INO','PERSPECTIVA '+(i+1),[c[0]+'. '+c[1]],'I');entry('NARRAÇÃO · MYTHIRION RISE','CONSEQUÊNCIA',[c[2]]);
 index++;
 if(index<chapters.length){render();entry('NARRAÇÃO · MYTHIRION RISE','CENA '+(index+1)+' · CAPÍTULO I',chapters[index].text);window.scrollTo({top:0,behavior:'smooth'})}
 else finish();
}
function finish(){
 choices.innerHTML='<div class="chapter-end"><span class="end-mark">✦</span><h3>O peso da diferença...</h3><p>O primeiro capítulo da jornada de Ino foi concluído. A rota canônica segue para R2000, quando ele tenta encontrar um lugar no mundo.</p><button class="send-btn" id="to-chapter-two">CONTINUAR · CAPÍTULO II ↗</button></div>';
 $('#choice-prompt').textContent='Capítulo I concluído';$('#choice-count').textContent='CAPÍTULO CONCLUÍDO';$('#objective-title').textContent='A jornada continua';$('#objective-copy').textContent='O próximo registro acompanha Ino aos dezesseis anos, em R2000.';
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
 $('#start-canon').dataset.stage='chapter3';
 window.scrollTo({top:0,behavior:'smooth'});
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
 stage=1;index=0;$('#campaign-intro').hidden=true;$('#game-workspace').hidden=false;log.innerHTML='';
 $('#player-action').placeholder='Registre uma percepção ou pensamento de Ino...';
 $('#choice-foot');render();entry('NARRAÇÃO · MYTHIRION RISE','CENA 1 · CAPÍTULO I',chapters[0].text);
 window.scrollTo({top:0,behavior:'smooth'});
},true);
})();