{
 const toggle=document.querySelector('.menu-button'),nav=document.querySelector('header nav');
 const showMenu=open=>{nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open))};
 toggle.onclick=()=>showMenu(!nav.classList.contains('open'));
 document.addEventListener('click',e=>{if(!toggle.contains(e.target))showMenu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){showMenu(false);toggle.focus()}});
}

const tabs=[...document.querySelectorAll('.toc a')];
function highlight(){
 const active=tabs.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=100).pop();
 tabs.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',highlight,{passive:true});highlight();
const dialog=document.getElementById('callback');
const fullName=document.getElementById('fullName'),phone=document.getElementById('phone');
const fallback=document.getElementById('fallback');
const subject=document.querySelector('h1').textContent.trim();
document.querySelectorAll('[aria-controls="callback"]').forEach(button=>button.onclick=()=>{
 dialog.showModal();
});
document.getElementById('closeForm').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
dialog.addEventListener('close',()=>{fallback.hidden=true});
for(const el of [fullName,phone])el.oninput=()=>{el.setCustomValidity('');fallback.hidden=true};
document.getElementById('requestCall').onsubmit=e=>{
 e.preventDefault();
 const name=fullName.value.trim(),tel=phone.value.trim();
 if(!/\p{L}/u.test(name)){
  fullName.setCustomValidity('Укажите ваше имя.');fullName.reportValidity();return;
 }
 if(!/^\+?[\d\s().-]+$/.test(tel)||!/^\d{10,15}$/.test(tel.replace(/\D/g,''))){
  phone.setCustomValidity('Введите номер телефона от 10 до 15 цифр.');phone.reportValidity();return;
 }
 const body='Сергей, здравствуйте! '+'Прошу перезвонить мне. Тема — '+subject+'.'+'\r\n\r\nФИО: '+name+'\r\nТелефон: '+tel;
 fallback.hidden=false;
 location.href='mailto:info@zaykov.pro?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
};
