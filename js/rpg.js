const $=(s,root=document)=>root.querySelector(s);
const toast=(message)=>{const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>el.classList.remove('show'),2300)};
const textarea=$('#player-action');
function sendAction(){const value=textarea.value.trim();if(!value){textarea.focus();toast('Escreva sua ação antes de continuar.');return}const log=$('#action-log');const entry=document.createElement('div');entry.className='narrative panel narrative-entry';entry.innerHTML='<div class="narrative-top"><div class="narrator-icon">V</div><div class="narrator-name">SUA AÇÃO<small>REGISTRO DA JORNADA</small></div></div>';const p=document.createElement('p');p.textContent=value;entry.appendChild(p);log.appendChild(entry);textarea.value='';textarea.style.height='';toast('Ação registrada nesta demonstração. O narrador ainda não está conectado.');entry.scrollIntoView({behavior:'smooth',block:'center'})}
$('#send-action').addEventListener('click',sendAction);
textarea.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter')sendAction()});
$('#sheet-open').addEventListener('click',()=>$('#sheet-modal').classList.add('open'));
$('#sheet-close').addEventListener('click',()=>$('#sheet-modal').classList.remove('open'));
$('#sheet-modal').addEventListener('click',e=>{if(e.target.id==='sheet-modal')e.currentTarget.classList.remove('open')});
document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const target=btn.dataset.target;if(target==='character'){$('#sheet-modal').classList.add('open')}else if(target==='journal'){toast('Diário da campanha: ainda sem registros.')}else if(target==='inventory'){toast('Inventário demonstrativo: 3 espaços ocupados.')}else if(target==='world'){toast('Atlas do mundo: módulo visual em preparação.')}else{toast('Você está na jornada atual.')}}));
$('#new-session').addEventListener('click',()=>{if(confirm('Começar uma nova jornada demonstrativa? O registro desta tela será limpo.')){$('#action-log').innerHTML='';toast('Nova jornada demonstrativa iniciada.')}});
$('#era-select').addEventListener('change',e=>{const label=e.target.options[e.target.selectedIndex].text;$('#era-label').textContent=label.toUpperCase();toast('Época selecionada: '+label)});
$('#attach-image').addEventListener('click',()=>toast('A geração e o envio de imagens serão conectados em uma etapa futura.'));
$('#dice-roll').addEventListener('click',()=>{const n=Math.floor(Math.random()*20)+1;toast('Teste demonstrativo: d20 = '+n)});

$('#world-tab').addEventListener('click',()=>toast('Atlas temporal em construção: eras, regiões e eventos históricos.'));
