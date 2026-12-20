(() => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const images = ['entry-door.png', 'garage-door.png', 'window-room.png'];
  const slideshow = document.createElement('div');
  slideshow.className = 'hero-slideshow';
  images.forEach((image, index) => { const slide = document.createElement('div'); slide.className = `hero-slide${index === 0 ? ' active' : ''}`; slide.style.backgroundImage = `url('${image}')`; slideshow.appendChild(slide); });
  hero.prepend(slideshow);
  const slides = [...slideshow.children];
  let current = 0;
  setInterval(() => { slides[current].classList.remove('active'); current = (current + 1) % slides.length; slides[current].classList.add('active'); }, 6000);
})();
