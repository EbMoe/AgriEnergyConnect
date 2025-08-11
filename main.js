
// main.js - shared functionality
document.addEventListener('DOMContentLoaded', ()=> {
  // mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if(hamburger){
    hamburger.addEventListener('click', ()=> {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('open');
    });
  }

  // reveal on scroll
  const revealEls = document.querySelectorAll('.section h2, .card, .stat');
  const observer = new IntersectionObserver((entries)=> {
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.18});
  revealEls.forEach(el=>observer.observe(el));

  // counters
  const counters = document.querySelectorAll('[data-target]');
  const counterObs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const target = +el.getAttribute('data-target');
        let count = 0;
        const step = Math.max(1, Math.floor(target/120));
        const tick = ()=> {
          count += step;
          if(count < target){ el.textContent = count; requestAnimationFrame(tick); }
          else el.textContent = target;
        };
        tick();
        counterObs.unobserve(el);
      }
    });
  }, {threshold:0.5});
  counters.forEach(c=>counterObs.observe(c));

  // contact form front-end validation + mock send
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = form.querySelector('[name=name]').value.trim();
      const email = form.querySelector('[name=email]').value.trim();
      const msg = form.querySelector('[name=message]').value.trim();
      if(!name || !email || !msg){
        alert('Please fill in name, email and message.');
        return;
      }
      // mock send: show a success message and reset
      const sendBtn = form.querySelector('button');
      sendBtn.disabled = true; sendBtn.textContent = 'Sending...';
      setTimeout(()=>{
        sendBtn.disabled = false; sendBtn.textContent = 'Send Message';
        alert('Thanks, ' + name + '! Your message has been sent (mock). Connect a backend to make it real.');
        form.reset();
      }, 1000);
    });
  }

  // simple client-side routing for smooth page transitions (works between our files)
  const links = document.querySelectorAll('a[data-nav]');
  links.forEach(l=>{
    l.addEventListener('click', (ev)=>{
      const href = l.getAttribute('href');
      if(href.startsWith('#')) return;
      // allow default navigation; could add prefetch or animated transitions here
    });
  });
});
