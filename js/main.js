/* The Bridal Canvas — main JS
   EDIT phone/whatsapp number in HTML data-phone attribute or .whatsapp-float link
*/
document.addEventListener('DOMContentLoaded',()=>{

  // Nav scroll effect
  const nav=document.querySelector('.nav');
  window.addEventListener('scroll',()=>{
    if(window.scrollY>30) nav?.classList.add('scrolled');
    else nav?.classList.remove('scrolled');
  });

  // Mobile menu
  const toggle=document.querySelector('.menu-toggle');
  const links=document.querySelector('.nav-links');
  toggle?.addEventListener('click',()=>links.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));

  // Scroll reveal
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Animated counters
  const counters=document.querySelectorAll('[data-count]');
  const cio=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(e.isIntersecting){
        const el=e.target,end=+el.dataset.count;let cur=0;
        const step=Math.max(1,Math.ceil(end/60));
        const t=setInterval(()=>{cur+=step;if(cur>=end){cur=end;clearInterval(t)}el.textContent=cur+(el.dataset.suffix||'')},25);
        cio.unobserve(el);
      }
    });
  },{threshold:.5});
  counters.forEach(c=>cio.observe(c));

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(it=>{
    it.querySelector('.faq-q').addEventListener('click',()=>it.classList.toggle('open'));
  });

  // Lightbox
  const lb=document.querySelector('.lightbox');
  if(lb){
    const lbImg=lb.querySelector('img');
    document.querySelectorAll('.gallery-item img').forEach(img=>{
      img.style.cursor='zoom-in';
      img.addEventListener('click',()=>{lbImg.src=img.src;lb.classList.add('open')});
    });
    lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('close'))lb.classList.remove('open')});
  }

  // Parallax hero deco
  const decos=document.querySelectorAll('.hero-deco');
  window.addEventListener('scroll',()=>{
    const y=window.scrollY;
    decos.forEach((d,i)=>{d.style.transform=`translateY(${y*(i%2?-.15:.15)}px)`});
  });

  // Form submit (placeholder — connect to Formspree by setting action on the <form>)
  document.querySelectorAll('form.booking-form').forEach(f=>{
    f.addEventListener('submit',e=>{
      if(f.action && f.action.includes('formspree'))return; // let it submit
      e.preventDefault();
      const data=Object.fromEntries(new FormData(f).entries());
      const msg=`Hello The Bridal Canvas,%0AName: ${data.name||''}%0APhone: ${data.phone||''}%0AEvent: ${data.event||''}%0ADate: ${data.date||''}%0ALocation: ${data.location||''}%0AMessage: ${data.message||''}`;
      window.open(`https://wa.me/919594548102?text=${msg}`,'_blank');
    });
  });

  // Disable right-click (per request)
  document.addEventListener('contextmenu',e=>e.preventDefault());
  document.addEventListener('keydown',e=>{
    if(e.key==='F12'||(e.ctrlKey&&e.shiftKey&&['I','J','C'].includes(e.key))||(e.ctrlKey&&e.key==='U'))e.preventDefault();
  });
});
