const $=(s,root=document)=>root.querySelector(s);
let toastTimer;
const toast=(message)=>{const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)};
const textarea=$('#player-action');
function addNarrative(title,subtitle,text,kind='player'){
 const entry=document.createElement('article');entry.className='panel narrative narrative-entry';
 const top=document.createElement('div');top.className='narrative-top';
 const icon=document.createElement('div');icon.className='narrator-icon';icon.textContent=kind==='player'?'I':'M';
 const name=document.createElement('div');name.className='narrator-name';name.textContent=title;
 const small=document.createElement('small');small.textContent=subtitle;name.appendChild(small);top.append(icon,name);entry.appendChild(top);
 const p=document.createElement('p');p.textContent=text;entry.appendChild(p);$('#action-log').appendChild(entry);
 entry.scrollIntoView({behavior:'smooth',block:'center'});
}
function sendAction(){const value=textarea.value.trim();if(!value){textarea.focus();toast('Descreva o que Ino tenta fazer.');return}
 addNarrative('AÇÃO DE INO','REGISTRO DA JORNADA',value);
 textarea.value='';textarea.style.height='';
 toast('Ação registrada na demonstração. O narrador ainda não está conectado.');
}
$('#send-action').addEventListener('click',sendAction);
textarea.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter')sendAction()});
document.querySelectorAll('.suggestion').forEach(btn=>btn.addEventListener('click',()=>{textarea.value=btn.dataset.action;textarea.focus()}));
$('#sheet-open').addEventListener('click',()=>$('#sheet-modal').classList.add('open'));
$('#sheet-close').addEventListener('click',()=>$('#sheet-modal').classList.remove('open'));
$('#sheet-modal').addEventListener('click',e=>{if(e.target.id==='sheet-modal')e.currentTarget.classList.remove('open')});
document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const target=btn.dataset.target;
 if(target==='character'){$('#sheet-modal').classList.add('open')}
 else if(target==='journal'){toast('O diário será preenchido conforme a jornada avançar.')}
 else if(target==='inventory'){toast('Nenhum item inicial foi confirmado nos capítulos fornecidos.')}
 else toast('Você está acompanhando a jornada de Ino.')
}));
$('#new-session').addEventListener('click',()=>{
 if(confirm('Recomeçar a demonstração a partir da cena inicial na Ponte das Luzes?')){
  $('#action-log').innerHTML='';location.reload();
 }
});
$('#attach-image').addEventListener('click',()=>toast('Imagens de cena serão conectadas em uma etapa futura.'));
$('#dice-roll').addEventListener('click',()=>toast('Os testes e atributos ainda não foram definidos pelo sistema de regras.'));
$('#world-tab').addEventListener('click',()=>toast('O cânone registra o passado do livro. A campanha alternativa começa nas decisões do jogador.'));
