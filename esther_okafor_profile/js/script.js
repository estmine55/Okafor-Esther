(() => {
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  const prev = document.querySelector('.carousel-arrow.prev');
  const next = document.querySelector('.carousel-arrow.next');
  const kicker = document.getElementById('slide-kicker');
  const caption = document.getElementById('slide-caption');
  const carousel = document.querySelector('.carousel');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  const captions = [
    ['THE JOURNEY', 'Curiosity makes room for possibility.'],
    ['MEDICINE & SCIENCE', 'Learning to understand, care, and contribute.'],
    ['TECH & INNOVATION', 'Finding new ways to turn ideas into impact.'],
    ['INTENTIONAL LIVING', 'Making space for the things that matter.'],
    ['CAMPUS & COMMUNITY', 'Growing through people, places, and experience.']
  ];
  let current = 0;
  let timer;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
      dot.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
    kicker.textContent = `${String(current + 1).padStart(2, '0')} / 05 · ${captions[current][0]}`;
    caption.textContent = captions[current][1];
  }
  function stopTimer() { window.clearInterval(timer); }
  function startTimer() {
    stopTimer();
    if (!reducedMotion) timer = window.setInterval(() => showSlide(current + 1), 4500);
  }
  prev.addEventListener('click', () => { showSlide(current - 1); startTimer(); });
  next.addEventListener('click', () => { showSlide(current + 1); startTimer(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); startTimer(); }));
  carousel.addEventListener('mouseenter', stopTimer);
  carousel.addEventListener('mouseleave', startTimer);
  carousel.addEventListener('focusin', stopTimer);
  carousel.addEventListener('focusout', startTimer);

  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.concat(Array.from(document.querySelectorAll('.nav-cta'))).forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const sections = ['home', 'about', 'contact', 'blog']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => observer.observe(section));

  document.getElementById('year').textContent = new Date().getFullYear();
  showSlide(0);
  startTimer();
})();
