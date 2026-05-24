document.addEventListener('DOMContentLoaded', function(){
  const helloBtn = document.getElementById('helloBtn');
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  const navLinks = document.querySelectorAll('.site-nav a');

  // Hello button interaction
  helloBtn.addEventListener('click', function(){
    alert('Hello! Thanks for visiting — Kent Philip C. Brillantes');
  });

  // Mobile nav toggle
  navToggle.addEventListener('click', function(){
    siteNav.classList.toggle('open');
  });
  siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=> siteNav.classList.remove('open')));

  // Highlight nav links on scroll
  const sections = document.querySelectorAll('main section[id]');
  const obsOptions = {root:null,rootMargin:'-20% 0px -40% 0px',threshold:0};
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = document.querySelector('.site-nav a[href="#'+id+'"]');
      if(entry.isIntersecting){
        navLinks.forEach(l=>l.classList.remove('active'));
        if(link) link.classList.add('active');
      }
    });
  }, obsOptions);
  sections.forEach(s => observer.observe(s));

  // Back-to-top
  const backTop = document.querySelector('.back-top');
  if(backTop){ backTop.addEventListener('click', (e)=>{ e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'}); }); }
});
