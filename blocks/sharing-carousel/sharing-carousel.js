export default function decorate(block) {
  const slides = [...block.children];
  if (!slides.length) return;

  // Build slide data from rows
  const slideData = slides.map((row) => {
    const cols = [...row.children];
    const imageCol = cols[0];
    const textCol = cols[1];
    const picture = imageCol?.querySelector('picture');
    const heading = textCol?.querySelector('h6');
    const paragraph = textCol?.querySelector('p');
    return { picture, heading, paragraph };
  });

  // Clear block
  block.textContent = '';

  // Create carousel viewport (large image area)
  const viewport = document.createElement('div');
  viewport.className = 'sharing-carousel-viewport';

  const slidesContainer = document.createElement('div');
  slidesContainer.className = 'sharing-carousel-slides';

  slideData.forEach((data, i) => {
    const slide = document.createElement('div');
    slide.className = 'sharing-carousel-slide';
    if (i === 0) slide.classList.add('active');
    slide.setAttribute('aria-hidden', i !== 0);
    if (data.picture) {
      const pic = data.picture.cloneNode(true);
      slide.append(pic);
    }
    slidesContainer.append(slide);
  });

  viewport.append(slidesContainer);

  // Navigation arrows
  const nav = document.createElement('div');
  nav.className = 'sharing-carousel-nav';

  const prevBtn = document.createElement('button');
  prevBtn.className = 'sharing-carousel-arrow sharing-carousel-prev';
  prevBtn.setAttribute('aria-label', 'Go to previous slide');
  prevBtn.innerHTML = '<svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M18.68 22.764h8.526a.78.78 0 1 0 0-1.56H18.68l2.769-2.77a.78.78 0 0 0-1.103-1.103l-4.101 4.101a.78.78 0 0 0 0 1.104l4.1 4.1a.78.78 0 0 0 1.104-1.103z" fill="#FCFCFC"/></svg>';

  const nextBtn = document.createElement('button');
  nextBtn.className = 'sharing-carousel-arrow sharing-carousel-next';
  nextBtn.setAttribute('aria-label', 'Go to next slide');
  nextBtn.innerHTML = '<svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M25.323 22.765h-8.527a.78.78 0 0 1 0-1.56h8.526l-2.769-2.77a.78.78 0 0 1 1.103-1.103l4.101 4.101a.78.78 0 0 1 0 1.103l-4.1 4.101a.78.78 0 0 1-1.104-1.103z" fill="#FCFCFC"/></svg>';

  nav.append(prevBtn, nextBtn);

  // Tout descriptions below
  const touts = document.createElement('div');
  touts.className = 'sharing-carousel-touts';

  slideData.forEach((data, i) => {
    const tout = document.createElement('button');
    tout.className = 'sharing-carousel-tout';
    if (i === 0) tout.classList.add('active');

    if (data.heading) {
      const h = document.createElement('h6');
      h.textContent = data.heading.textContent;
      tout.append(h);
    }
    if (data.paragraph) {
      const p = document.createElement('p');
      p.textContent = data.paragraph.textContent;
      tout.append(p);
    }
    touts.append(tout);
  });

  viewport.append(nav);
  block.append(viewport, touts);

  // Carousel logic
  let currentSlide = 0;
  const totalSlides = slideData.length;

  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentSlide = index;

    // Update slides
    const allSlides = slidesContainer.querySelectorAll('.sharing-carousel-slide');
    allSlides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
      s.setAttribute('aria-hidden', i !== index);
    });

    // Update touts
    const allTouts = touts.querySelectorAll('.sharing-carousel-tout');
    allTouts.forEach((t, i) => {
      t.classList.toggle('active', i === index);
    });

    // Update arrow states
    prevBtn.classList.toggle('disabled', index === 0);
    nextBtn.classList.toggle('disabled', index === totalSlides - 1);
  }

  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  touts.querySelectorAll('.sharing-carousel-tout').forEach((tout, i) => {
    tout.addEventListener('click', () => goToSlide(i));
  });

  // Initialize arrow states
  goToSlide(0);
}
