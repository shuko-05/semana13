// UI helpers
document.getElementById('year').textContent = new Date().getFullYear();

// Hamburger toggle
const btnMenu = document.getElementById('btnMenu');
const nav = document.getElementById('mainNav');
btnMenu?.addEventListener('click', () => {
  const expanded = btnMenu.getAttribute('aria-expanded') === 'true';
  btnMenu.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('show');
  // anim hamburger lines
  btnMenu.classList.toggle('open');
});

// close nav on link click (mobile)
document.querySelectorAll('.nav-link').forEach(a=>{
  a.addEventListener('click', ()=> {
    if(nav.classList.contains('show')) nav.classList.remove('show');
    btnMenu.setAttribute('aria-expanded','false');
  });
});

// keyboard accessible cards: enter triggers click (microinteraction)
document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener('keydown', e=>{
    if(e.key === 'Enter' || e.key === ' ') {
      card.click();
    }
  });
  card.addEventListener('click', () => {
    // feedback sin molestar: modal simple (puedes reemplazar por redirección)
    const title = card.querySelector('h3')?.textContent || 'Item';
    showToast(`Has abierto: ${title}`);
  });
});

// toast mensaje simple
function showToast(msg){
  if(document.querySelector('.mini-toast')) return;
  const t = document.createElement('div');
  t.className = 'mini-toast';
  t.textContent = msg;
  Object.assign(t.style, {position:'fixed', right:'24px', bottom:'24px', padding:'10px 14px', background:'rgba(0,0,0,.7)', color:'#fff', borderRadius:'10px', zIndex:9999});
  document.body.appendChild(t);
  setTimeout(()=> t.style.opacity = '0', 1800);
  setTimeout(()=> t.remove(), 2300);
}

// smooth scroll behavior for anchor links (progressive enhancement)
document.querySelectorAll('a[href^="#"], a[href$=".html"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    // allow normal nav for full links; for same-page anchors we smooth-scroll
    if(a.hash && document.querySelector(a.hash)){
      e.preventDefault();
      document.querySelector(a.hash).scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});
