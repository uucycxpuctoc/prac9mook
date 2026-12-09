const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Плавное появление, полосы навыков
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('visible');
  $$('.track i',e.target).forEach(i=>i.style.width=i.dataset.level+'%');
  io.unobserve(e.target);
}),{threshold:.15});
$$('.reveal').forEach(el=>io.observe(el));
// Счётчики
const cio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,end=+el.dataset.count;let n=0;
  const t=setInterval(()=>{n++;el.textContent=n;if(n>=end)clearInterval(t)},180);
  cio.unobserve(el);
}),{threshold:.5});
$$('[data-count]').forEach(el=>cio.observe(el));
// Индикатор прокрутки
const bar=$('#progress');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'});
// Меню-бургер
$('#burger').addEventListener('click',()=>$('#menu').classList.toggle('open'));
// Печатающийся текст
const typed=$('#typed');
if(typed){
  const words=['верстаю адаптивные сайты','пишу на JavaScript','учусь в группе CS 406','делаю портфолио'];
  let w=0,c=0,del=false;
  (function tick(){
    const word=words[w];
    typed.textContent=word.slice(0,c);
    if(!del&&c===word.length){del=true;return setTimeout(tick,1400)}
    if(del&&c===0){del=false;w=(w+1)%words.length}
    c+=del?-1:1;
    setTimeout(tick,del?35:70);
  })();
}
// Слайдер
const slider=$('#slider');
if(slider){
  const slides=$('.slides',slider),n=slides.children.length,dots=$('#dots');let i=0,timer;
  for(let k=0;k<n;k++){const b=document.createElement('button');b.setAttribute('aria-label','Слайд '+(k+1));b.onclick=()=>{go(k);reset()};dots.appendChild(b)}
  const go=k=>{i=(k+n)%n;slides.style.transform=`translateX(-${i*100}%)`;$$('button',dots).forEach((d,j)=>d.classList.toggle('on',j===i))};
  const reset=()=>{clearInterval(timer);timer=setInterval(()=>go(i+1),5000)};
  $('.prev',slider).onclick=()=>{go(i-1);reset()};
  $('.next',slider).onclick=()=>{go(i+1);reset()};
  go(0);reset();
}
// Модальное окно проектов
const modal=$('#modal');
if(modal){
  $$('.open-modal').forEach(b=>b.addEventListener('click',()=>{$('#m-title').textContent=b.dataset.title;$('#m-text').textContent=b.dataset.text;modal.hidden=false}));
  const hide=()=>modal.hidden=true;
  $('#close').onclick=hide;
  modal.addEventListener('click',e=>{if(e.target===modal)hide()});
  addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
}
// Фильтр проектов
$$('.chipbtn').forEach(b=>b.addEventListener('click',()=>{
  $$('.chipbtn').forEach(x=>x.classList.toggle('on',x===b));
  $$('.card').forEach(c=>{c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f);c.classList.add('visible')});
}));
// Галерея: увеличение
const lb=$('#lightbox');
if(lb){
  $$('.shot').forEach(s=>s.addEventListener('click',()=>{$('#limg').src=s.dataset.img;lb.hidden=false}));
  const hide=()=>lb.hidden=true;
  $('#lclose').onclick=hide;
  lb.addEventListener('click',e=>{if(e.target===lb)hide()});
  addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
}
// Форма
const form=$('#form');
if(form){
  const toast=$('#toast');
  const show=t=>{toast.textContent=t;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3200)};
  form.addEventListener('submit',e=>{
    e.preventDefault();let ok=true;
    $$('[required]',form).forEach(f=>{
      const bad=f.type==='checkbox'?!f.checked:!f.value.trim()||(f.type==='email'&&!/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle('invalid',bad);if(bad)ok=false;
    });
    show(ok?'Спасибо! Сообщение отправлено.':'Заполните все поля корректно.');
    if(ok)form.reset();
  });
}
