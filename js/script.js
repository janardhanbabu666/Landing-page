const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (open) {
    nav.style.display = 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '72px';
    nav.style.right = '20px';
    nav.style.background = '#fff';
    nav.style.padding = '12px';
    nav.style.borderRadius = '12px';
    nav.style.boxShadow = '0 12px 40px rgba(15,23,42,0.08)';
  } else {
    nav.style.display = '';
    nav.style.position = '';
    nav.style.background = '';
    nav.style.padding = '';
    nav.style.boxShadow = '';
    nav.style.borderRadius = '';
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth >= 720) {
    nav.style.display = '';
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 20;
    window.scrollTo({ top: y, behavior: 'smooth' });
    if (window.innerWidth < 720 && menuToggle.classList.contains('open')) {
      menuToggle.click();
    }
  });
});
const testimonialsWrap = document.getElementById('testimonialsWrap');
const cards = Array.from(document.querySelectorAll('.testimonial-card'));
const prevBtn = document.getElementById('prevTest');
const nextBtn = document.getElementById('nextTest');
let index = 0;
function updateTestimonials() {
  testimonialsWrap.style.transform = `translateX(-${index * 100}%)`;
  cards.forEach((c,i)=> c.classList.toggle('active', i===index));
}
prevBtn.addEventListener('click', ()=> {
  index = Math.max(0, index-1);
  updateTestimonials();
});
nextBtn.addEventListener('click', ()=> {
  index = Math.min(cards.length-1, index+1);
  updateTestimonials();
});
setInterval(()=> {
  index = (index + 1) % cards.length;
  updateTestimonials();
}, 6000);
document.getElementById('copyYear').textContent = new Date().getFullYear();
