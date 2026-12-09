// Плавное появление при прокрутке
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Бургер-меню
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.addEventListener('click',()=>menu.classList.toggle('open'));
// Слайдер
const slider=document.getElementById('slider');
if(slider){
  const slides=slider.querySelector('.slides'),n=slides.children.length;let i=0;
  const go=k=>{i=(k+n)%n;slides.style.transform=`translateX(-${i*100}%)`};
  slider.querySelector('.prev').onclick=()=>go(i-1);
  slider.querySelector('.next').onclick=()=>go(i+1);
  setInterval(()=>go(i+1),5000);
}
// Модальное окно
const modal=document.getElementById('modal');
if(modal){
  document.querySelectorAll('.open-modal').forEach(b=>b.addEventListener('click',()=>{
    document.getElementById('m-title').textContent=b.dataset.title;
    document.getElementById('m-text').textContent=b.dataset.text;
    modal.hidden=false;
  }));
  const hide=()=>modal.hidden=true;
  document.getElementById('close').onclick=hide;
  modal.addEventListener('click',e=>{if(e.target===modal)hide()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
}
// Форма обратной связи
const form=document.getElementById('form');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    let ok=true;
    form.querySelectorAll('[required]').forEach(f=>{
      const bad=f.type==='checkbox'?!f.checked:!f.value.trim()||(f.type==='email'&&!/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle('invalid',bad);if(bad)ok=false;
    });
    document.getElementById('status').textContent=ok?'Спасибо! Сообщение отправлено.':'Заполните все поля корректно.';
    if(ok)form.reset();
  });
}
