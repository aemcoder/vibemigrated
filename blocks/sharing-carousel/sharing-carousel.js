export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  // Extract slide data from rows
  const slides = rows.map((row) => {
    const cols = [...row.children];
    const imageCol = cols[0];
    const textCol = cols[1];
    const picture = imageCol?.querySelector('picture');
    const heading = textCol?.querySelector('h6, h5, h4, h3, h2');
    const paragraph = textCol?.querySelector('p');
    return { picture, heading, paragraph };
  });

  // Clear block
  block.textContent = '';

  // Create carousel container (the dark card area)
  const carouselContainer = document.createElement('div');
  carouselContainer.classList.add('sharing-carousel-card');

  // Glass wrapper for the image display
  const glassWrapper = document.createElement('div');
  glassWrapper.classList.add('sharing-carousel-glass');

  // Slides viewport
  const viewport = document.createElement('div');
  viewport.classList.add('sharing-carousel-viewport');

  const slidesInner = document.createElement('div');
  slidesInner.classList.add('sharing-carousel-slides');

  slides.forEach((slide, index) => {
    const slideEl = document.createElement('div');
    slideEl.classList.add('sharing-carousel-slide');
    if (index === 0) slideEl.classList.add('active');
    if (slide.picture) {
      const pic = slide.picture.cloneNode(true);
      slideEl.appendChild(pic);
    }
    slidesInner.appendChild(slideEl);
  });

  viewport.appendChild(slidesInner);
  glassWrapper.appendChild(viewport);
  carouselContainer.appendChild(glassWrapper);

  // Navigation arrows
  const navContainer = document.createElement('div');
  navContainer.classList.add('sharing-carousel-nav');

  const prevBtn = document.createElement('button');
  prevBtn.classList.add('sharing-carousel-arrow', 'sharing-carousel-prev');
  prevBtn.setAttribute('aria-label', 'Go to previous slide');
  prevBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 44"><path fill="#FCFCFC" fill-rule="evenodd" d="M18.68 22.764h8.526a.78.78 0 1 0 0-1.56H18.68l2.769-2.77a.78.78 0 0 0-1.103-1.103l-4.101 4.101a.78.78 0 0 0 0 1.104l4.1 4.1a.78.78 0 0 0 1.104-1.103z" clip-rule="evenodd"/></svg>';

  const nextBtn = document.createElement('button');
  nextBtn.classList.add('sharing-carousel-arrow', 'sharing-carousel-next');
  nextBtn.setAttribute('aria-label', 'Go to next slide');
  nextBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 44"><path fill="#FCFCFC" fill-rule="evenodd" d="M25.323 22.765h-8.527a.78.78 0 0 1 0-1.56h8.526l-2.769-2.77a.78.78 0 0 1 1.103-1.103l4.101 4.101a.78.78 0 0 1 0 1.103l-4.1 4.101a.78.78 0 0 1-1.104-1.103z" clip-rule="evenodd"/></svg>';

  navContainer.appendChild(prevBtn);
  navContainer.appendChild(nextBtn);

  // Descriptions container (3-column touts below)
  const descriptionsContainer = document.createElement('div');
  descriptionsContainer.classList.add('sharing-carousel-descriptions');

  slides.forEach((slide, index) => {
    const descBtn = document.createElement('button');
    descBtn.classList.add('sharing-carousel-desc');
    if (index === 0) descBtn.classList.add('active');

    if (slide.heading) {
      const h = slide.heading.cloneNode(true);
      descBtn.appendChild(h);
    }
    if (slide.paragraph) {
      const p = slide.paragraph.cloneNode(true);
      descBtn.appendChild(p);
    }

    descBtn.addEventListener('click', () => {
      goToSlide(index);
    });

    descriptionsContainer.appendChild(descBtn);
  });

  block.appendChild(carouselContainer);
  block.appendChild(navContainer);
  block.appendChild(descriptionsContainer);

  // Carousel logic
  let currentSlide = 0;
  const totalSlides = slides.length;

  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentSlide = index;

    // Update slides
    const slideEls = slidesInner.querySelectorAll('.sharing-carousel-slide');
    slideEls.forEach((el, i) => {
      el.classList.toggle('active', i === index);
    });

    // Translate slides
    slidesInner.style.transform = `translateX(-${index * 100}%)`;

    // Update descriptions
    const descEls = descriptionsContainer.querySelectorAll('.sharing-carousel-desc');
    descEls.forEach((el, i) => {
      el.classList.toggle('active', i === index);
    });

    // Update arrow states
    prevBtn.classList.toggle('disabled', index === 0);
    nextBtn.classList.toggle('disabled', index === totalSlides - 1);
  }

  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  // Initialize
  goToSlide(0);
}
