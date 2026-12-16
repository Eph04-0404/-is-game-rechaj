const nav=document.getElementById('nav');
document.getElementById('hamb').addEventListener('click',()=>{const open=nav.classList.toggle('open');document.getElementById('hamb').setAttribute('aria-expanded',open?'true':'false')});
document.getElementById('year').textContent=new Date().getFullYear();
const overlay=document.getElementById('overlay');
function showModal(type){const titles={login:'Konekte sou kont ou',register:'Kreye kont ou',support:'Kontakte IS GAME RECHAJ'};const desc={login:'Paj koneksyon an ap konstwi nan pwochen etap la.',register:'Paj enskripsyon an ap konstwi nan pwochen etap la.',support:'N ap ajoute enfòmasyon kontak ofisyèl la isit la.'};document.getElementById('dialogTitle').textContent=titles[type]||'IS GAME RECHAJ';document.getElementById('dialogDesc').textContent=desc[type]||'';overlay.classList.add('show')}
document.querySelectorAll('[data-modal]').forEach(b=>b.addEventListener('click',()=>showModal(b.dataset.modal)));
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{showModal('register')}));
function closeModal(){overlay.classList.remove('show')}
document.getElementById('close').addEventListener('click',closeModal);document.getElementById('ok').addEventListener('click',closeModal);overlay.addEventListener('click',e=>{if(e.target===overlay)closeModal()});
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
