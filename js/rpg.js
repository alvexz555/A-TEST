const $=(s,root=document)=>root.querySelector(s);
let toastTimer;
const toast=(message)=>{const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)};
const scenes=[
{tag:'PONTE DAS LUZES · RIWONDA',kicker:'O ABRIGO DE INO',heading:'O dia amanheceu',objective:'A ponte está em perigo',objectiveCopy:'A discussão entre os irmãos ameaça o único abrigo de Ino.',home:'Ponte das Luzes',group:'Sozinho',trakam:'Desconhecido',sairon:'Desconhecido',art:'bridge-scene',prompt:'Como Ino acompanha o conflito?',text:['O dia amanheceu. Acima da ponte, a madeira estremeceu. Ino acordou assustado. Duas figuras lutavam por um pedaço de pão, e o som dos cascos contra a madeira ecoava seco e oco.','Eram porkidios. O maior se chamava Trakam; o menor, Sairon. Tinham corpos densos, focinhos alongados, pele espessa e olhos marcados por algo que não era apenas raiva: era necessidade.','Trakam insistia que havia pegado o pão primeiro. Sairon respondia que ser maior não significava ser mais rápido. A discussão cresceu até virar uma briga entre os irmãos.','A palavra “irmão” ecoou na mente de Ino. Ele permaneceu imóvel. Então, com um empurrão brusco, Trakam lançou Sairon para trás. A madeira cedeu. A ponte que era o lar de Ino começou a se partir.'],choices:[['Manter-se imóvel','Ino observa sem interferir, como no relato original.','Ino não se aproxima. A briga continua e a ponte cede.'],['Observar os dois irmãos','Tentar compreender a relação entre os porkidios antes de qualquer reação.','Ino acompanha a discussão. A palavra “irmão” fica presa em seus pensamentos.'],['Prestar atenção no pão','A fome dos dois faz Ino reconhecer a própria necessidade.','O pão continua no centro da disputa. Ino permanece sem comida, enquanto a ponte começa a ceder.']]},
{tag:'PONTE DESTRUÍDA · RIO',kicker:'O ÚNICO LAR',heading:'A madeira cedeu',objective:'Sairon está prestes a cair',objectiveCopy:'A ponte se rompeu. Trakam tenta segurar o próprio irmão.',home:'Ponte destruída',group:'Sozinho',trakam:'Irmão de Sairon',sairon:'Irmão de Trakam',art:'scene-broken',prompt:'O que mais chama a atenção de Ino?',text:['Sairon caiu na água junto com o pão. O rio rugia. No último instante, Trakam segurou o braço do irmão. Por um momento, hesitou.','— Perdão... eu agi por impulso. Não foi assim que nossa mãe me ensinou.','Sairon ofegava, tremendo. — Eu te perdoo... por pegar meu pão.','Ino sentiu uma dor profunda atravessar o peito. Aquela ponte era seu abrigo, seu único lar, e estava sendo destruída diante dele. Os dois irmãos se olharam, carregando fome, tristeza e medo.'],choices:[['Olhar para Sairon','A queda do porkidio faz Ino acompanhar o esforço de Trakam.','Trakam consegue segurar o irmão. O pedido de perdão quebra a tensão entre os dois.'],['Olhar para a ponte','A perda do abrigo pesa mais do que qualquer outra coisa naquele instante.','A madeira partida confirma que Ino perdeu o único lugar que chamava de lar.'],['Ouvir o pedido de perdão','Ino presta atenção no vínculo entre os irmãos.','Trakam reconhece o próprio erro e Sairon o perdoa.']]},
{tag:'MARGEM DO RIO · PONTE',kicker:'TRÊS CONTRA A FOME',heading:'Não estamos sozinhos',objective:'Encontrar comida juntos',objectiveCopy:'Os três estão sem comida e sem abrigo. A cooperação é a única possibilidade imediata.',home:'Ponte destruída',group:'Trio em formação',trakam:'Companheiro',sairon:'Companheiro',art:'scene-river',prompt:'Como Ino se abre para os irmãos?',text:['Ino levou a mão até sua bolsa. Vazia. Nenhuma sobra, nenhum pedaço guardado. Apenas silêncio.','— Eu... também tenho fome.','Sairon estreitou os olhos. — Então por que está olhando?','Ino olhou para os pedaços da ponte quebrada. — Porque eu morava aqui.','Os três ficaram ali. Sem pão. Sem abrigo. Sem solução. Mas Ino percebeu algo que antes não havia enxergado: não eram monstros. Eram apenas crianças assustadas.','— Três é melhor que dois — fungou Trakam. Sairon sugeriu que procurassem comida juntos. Ali nasceu uma amizade. Decidiram que não haveria um líder: seria cooperação mútua.'],choices:[['Contar que também está com fome','Ino deixa claro que não está em situação melhor do que eles.','A conversa deixa de ser sobre o pão e passa a ser sobre a sobrevivência dos três.'],['Explicar que morava ali','Ino revela por que a destruição da ponte o atingiu tanto.','Os irmãos entendem que aquele lugar era o lar de Ino.'],['Aceitar procurar comida juntos','Ino considera a possibilidade de não enfrentar tudo sozinho.','Os três concordam em cooperar, sem escolher um líder.']]},
{tag:'MARGEM DO RIO · NEBLINA',kicker:'UMA ALIANÇA IMPERFEITA',heading:'Ninguém será líder',objective:'Manter o grupo unido',objectiveCopy:'A amizade ainda é recente. Ino e Trakam entram em conflito, e Sairon tenta impedir que a tensão cresça.',home:'Sem abrigo',group:'Trio cooperando',trakam:'Companheiro · tensão',sairon:'Companheiro · mediador',art:'scene-fog',prompt:'Como Ino encara a discussão?',text:['Passou-se um tempo, e os três buscavam comida. No horizonte, do outro lado do rio, uma silhueta surgiu entre a névoa. Um forte cheiro de enxofre subiu pelo ar. O céu parecia mais escuro e o vento tornou-se frio.','Trakam decidiu que procurariam comida do outro lado. Ino questionou desde quando ele era o líder. Sairon provocou o irmão, e a discussão cresceu.','Trakam se gabou de ser o maior e o mais forte. Ino rebateu que sua inteligência brilhante provavelmente os levaria à morte. A provocação virou insulto: Trakam chamou Ino de aberração; Ino respondeu que preferia ser uma aberração inteligente a um animal caminhando para a morte.','— Chega! — interrompeu Sairon. — Você não sabe o que aconteceu. Nenhum de nós teve escolha.','Ino ficou em silêncio por um instante. Depois reconheceu que tinha ido longe demais e pediu desculpas pelo tom, mas deixou claro que não se curvaria a ninguém.'],choices:[['Defender sua independência','Ino não aceita que Trakam decida por todos.','A discussão acontece. Ino pede desculpas pelo tom, mas mantém sua posição.'],['Reconhecer a dor dos irmãos','Ino considera que nenhum dos três escolheu a própria condição.','A intervenção de Sairon faz Ino refletir. Ele reconhece que passou dos limites.'],['Não recuar diante do insulto','Ino se recusa a aceitar que sua aparência defina seu valor.','A discussão chega ao limite. Ino se desculpa pelo excesso, sem abrir mão da própria independência.']]},
{tag:'PONTE DE ENTRADA · NEBLINA',kicker:'ALGO OBSERVA',heading:'O que existe lá?',objective:'Atravessar a ponte de entrada',objectiveCopy:'Uma estrutura aparece e desaparece na neblina. Há fumaça, enxofre e sinais de que algo está próximo.',home:'Sem abrigo',group:'Trio unido',trakam:'Companheiro',sairon:'Companheiro',art:'scene-smoke',prompt:'Como o grupo se aproxima do desconhecido?',text:['O vento mudou. Já não era apenas frio: carregava fumaça. Fraca, distante, mas real. Fogo não nascia sozinho. Fogo pedia mãos. E mãos significavam gente.','À frente, a silhueta parecia ganhar forma — ou perdê-la. Era um prédio, talvez. Alto demais, torto demais, errado demais. Se ainda restava comida naquele mundo faminto, poderia estar escondida ali.','Ao chegarem à ponte de entrada, cada passo fazia a madeira ranger. O vento cortava o rosto, trazendo um cheiro metálico e de enxofre. Sombras se contorciam na neblina. Algo se mexeu na água. Um estalo seco ecoou.','A estrutura desapareceu na neblina. Uma presença invisível pairava ali, antiga e cruel. Algo os observava sem precisar se mostrar.','Os três avançaram devagar, silenciosos. A água borbulhava ao redor. Não era apenas uma estrutura que os esperava. Algo mais antigo, mais cruel, estava à espreita.'],choices:[['Avançar devagar','O grupo segue em silêncio, atento ao som da madeira e da água.','Os três avançam com cautela, como no encerramento do capítulo.'],['Observar as sombras','Ino tenta distinguir o que se move dentro da neblina.','As sombras continuam indistintas. A presença não se revela.'],['Prestar atenção no cheiro de fumaça','Ino procura entender de onde vem o sinal de fogo.','A fumaça continua sendo a única pista de que pode haver gente adiante.']]}
];
let sceneIndex=0,history=[];
const log=$('#action-log'),choiceList=$('#choice-list');
function addEntry(title,subtitle,paragraphs,kind='M'){
 const article=document.createElement('article');article.className='panel narrative narrative-entry';
 const top=document.createElement('div');top.className='narrative-top';
 const icon=document.createElement('div');icon.className='narrator-icon';icon.textContent=kind;
 const name=document.createElement('div');name.className='narrator-name';name.textContent=title;
 const small=document.createElement('small');small.textContent=subtitle;name.appendChild(small);top.append(icon,name);article.appendChild(top);
 paragraphs.forEach((value,i)=>{const p=document.createElement('p');p.textContent=value;if(i===paragraphs.length-1&&kind==='M')p.className='quote';article.appendChild(p)});
 log.appendChild(article);
}
function renderScene(){
 const s=scenes[sceneIndex];
 $('#scene-tag').textContent=s.tag;$('#scene-kicker').textContent=s.kicker;$('#scene-heading').textContent=s.heading;
 $('#scene-art').className='scene-art '+s.art;$('#choice-prompt').textContent=s.prompt;
 $('#choice-count').textContent='CENA '+(sceneIndex+1)+' DE '+scenes.length;
 $('#objective-title').textContent=s.objective;$('#objective-copy').textContent=s.objectiveCopy;
 $('#home-status').textContent=s.home;$('#group-status').textContent=s.group;
 $('#trakam-status').textContent=s.trakam;$('#sairon-status').textContent=s.sairon;
 $('#chapter-progress').style.width=((sceneIndex+1)/scenes.length*100)+'%';
 $('#progress-label').textContent=sceneIndex===scenes.length-1?'ENCERRAMENTO DO CAPÍTULO':'CAPÍTULO EM ANDAMENTO';
 choiceList.innerHTML='';
 s.choices.forEach((c,i)=>{
  const b=document.createElement('button');b.className='choice-button';b.type='button';
  const n=document.createElement('span');n.className='choice-number';n.textContent=String(i+1).padStart(2,'0');
  const copy=document.createElement('span');copy.className='choice-copy';
  const strong=document.createElement('strong');strong.textContent=c[0];
  const small=document.createElement('small');small.textContent=c[1];copy.append(strong,small);
  const arrow=document.createElement('span');arrow.className='choice-arrow';arrow.textContent='↗';
  b.append(n,copy,arrow);b.addEventListener('click',()=>choose(i));choiceList.appendChild(b);
 });
}
function choose(i){
 const s=scenes[sceneIndex],c=s.choices[i];history.push({scene:sceneIndex+1,choice:c[0]});
 addEntry('ESCOLHA DE INO','DECISÃO '+String(i+1).padStart(2,'0'),[c[0]+'. '+c[1]],'I');
 addEntry('NARRAÇÃO · MYTHIRION RISE','CONSEQUÊNCIA DA ESCOLHA',[c[2]],'M');
 sceneIndex++;
 if(sceneIndex<scenes.length){renderScene();if(sceneIndex===1)$('#ino-condition').textContent='Faminto · abrigo destruído';if(sceneIndex>=2)$('#ino-condition').textContent='Faminto · sem abrigo';addEntry('NARRAÇÃO · MYTHIRION RISE','CENA '+(sceneIndex+1)+' · ADAPTAÇÃO DO LIVRO',scenes[sceneIndex].text,'M');toast('Cena concluída. A rota canônica continua.')}
 else finishChapter();
 window.scrollTo({top:0,behavior:'smooth'});
}
function finishChapter(){
 choiceList.innerHTML='<div class="chapter-end"><span class="end-mark">✦</span><h3>O capítulo termina aqui.</h3><p>Ino, Trakam e Sairon avançaram pela neblina. O que os espera do outro lado ainda não foi revelado.</p><button class="send-btn" id="restart-chapter">RECOMEÇAR CAPÍTULO ↺</button></div>';
 $('#choice-prompt').textContent='Fim de “O peso da fome...”';$('#choice-count').textContent='CAPÍTULO CONCLUÍDO';
 $('#progress-label').textContent='CAPÍTULO CONCLUÍDO';$('#chapter-progress').style.width='100%';
 $('#objective-title').textContent='A presença continua oculta';$('#objective-copy').textContent='A próxima parte depende da continuação do livro.';
 $('#restart-chapter').addEventListener('click',restart);
 addEntry('FIM DO CAPÍTULO','O PESO DA FOME...',['A ponte ficou para trás. A fome continua. Mas Ino já não está sozinho. Diante deles, a neblina esconde algo que ainda não conhecem.'],'M');
 toast('Capítulo concluído. A rota canônica foi preservada.');
}
function restart(){sceneIndex=0;history=[];log.innerHTML='';$('#ino-condition').textContent='Faminto · sem moradia';renderScene();addEntry('NARRAÇÃO · MYTHIRION RISE','CENA 1 · ADAPTAÇÃO DO LIVRO',scenes[0].text,'M');toast('Capítulo reiniciado.')}
$('#send-action').addEventListener('click',()=>{const field=$('#player-action'),value=field.value.trim();if(!value){field.focus();toast('Escreva uma ação ou pensamento de Ino.');return}addEntry('AÇÃO LIVRE DE INO','REGISTRO EXPERIMENTAL',[value],'I');field.value='';toast('Ação registrada. Ela não altera a sequência canônica nesta versão.')});
$('#sheet-open').addEventListener('click',()=>$('#sheet-modal').classList.add('open'));
$('#sheet-close').addEventListener('click',()=>$('#sheet-modal').classList.remove('open'));
$('#sheet-modal').addEventListener('click',e=>{if(e.target.id==='sheet-modal')e.currentTarget.classList.remove('open')});
document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const t=btn.dataset.target;
 if(t==='character')$('#sheet-modal').classList.add('open');
 else if(t==='journal')toast(history.length?history.map(h=>'Cena '+h.scene+': '+h.choice).join(' · '):'As escolhas aparecerão no diário conforme a jornada avançar.');
 else if(t==='inventory')toast('Ino ainda não possui itens confirmados neste capítulo.');
 else toast('Você está acompanhando a rota canônica de Ino.');
}));
$('#new-session').addEventListener('click',()=>{if(confirm('Recomeçar O peso da fome... desde a primeira cena?'))restart()});
log.innerHTML='';renderScene();addEntry('NARRAÇÃO · MYTHIRION RISE','CENA 1 · ADAPTAÇÃO DO LIVRO',scenes[0].text,'M');

const startCanon=$('#start-canon');
if(startCanon){
 startCanon.addEventListener('click',()=>{
  $('#campaign-intro').hidden=true;
  $('#game-workspace').hidden=false;
  window.scrollTo({top:0,behavior:'instant'});
  toast('Rota canônica iniciada. A jornada de Ino começa agora.');
 });
}
