export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  // Extract slides data from rows
  const slides = rows.map((row) => {
    const cols = [...row.children];
    const imageCol = cols[0];
    const textCol = cols[1];
    const picture = imageCol?.querySelector('picture');
    const heading = textCol?.querySelector('h6');
    const paragraph = textCol?.querySelector('p');
    return { picture, heading, textCol, paragraph };
  });

  // Clear block
  block.textContent = '';

  // Build carousel viewport (image area)
  const viewport = document.createElement('div');
  viewport.className = 'sharing-carousel-viewport';

  const slidesContainer = document.createElement('div');
  slidesContainer.className = 'sharing-carousel-slides';

  slides.forEach((slide, i) => {
    const slideEl = document.createElement('div');
    slideEl.className = `sharing-carousel-slide${i === 0 ? ' active' : ''}`;
    if (slide.picture) {
      slideEl.appendChild(slide.picture.cloneNode(true));
    }
    slidesContainer.appendChild(slideEl);
  });

  viewport.appendChild(slidesContainer);

  // Navigation arrows
  const navContainer = document.createElement('div');
  navContainer.className = 'sharing-carousel-nav';

  const prevBtn = document.createElement('button');
  prevBtn.className = 'sharing-carousel-arrow sharing-carousel-prev';
  prevBtn.setAttribute('aria-label', 'Go to previous slide');
  prevBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 44"><path fill="#FCFCFC" fill-rule="evenodd" d="M18.68 22.764h8.526a.78.78 0 1 0 0-1.56H18.68l2.769-2.77a.78.78 0 0 0-1.103-1.103l-4.101 4.101a.78.78 0 0 0 0 1.104l4.1 4.1a.78.78 0 0 0 1.104-1.103z" clip-rule="evenodd"/></svg>';

  const nextBtn = document.createElement('button');
  nextBtn.className = 'sharing-carousel-arrow sharing-carousel-next';
  nextBtn.setAttribute('aria-label', 'Go to next slide');
  nextBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 44"><path fill="#FCFCFC" fill-rule="evenodd" d="M25.323 22.765h-8.527a.78.78 0 0 1 0-1.56h8.526l-2.769-2.77a.78.78 0 0 1 1.103-1.103l4.101 4.101a.78.78 0 0 1 0 1.103l-4.1 4.101a.78.78 0 0 1-1.104-1.103z" clip-rule="evenodd"/></svg>';

  navContainer.appendChild(prevBtn);
  navContainer.appendChild(nextBtn);

  // Description tabs
  const descriptionsContainer = document.createElement('div');
  descriptionsContainer.className = 'sharing-carousel-descriptions';

  slides.forEach((slide, i) => {
    const descBtn = document.createElement('button');
    descBtn.className = `sharing-carousel-desc${i === 0 ? ' active' : ''}`;
    const headingEl = document.createElement('h6');
    headingEl.textContent = slide.heading ? slide.heading.textContent : '';
    const paraEl = document.createElement('p');
    paraEl.textContent = slide.paragraph ? slide.paragraph.textContent : '';
    descBtn.appendChild(headingEl);
    descBtn.appendChild(paraEl);
    descBtn.addEventListener('click', () => goToSlide(i));
    descriptionsContainer.appendChild(descBtn);
  });

  block.appendChild(viewport);
  block.appendChild(navContainer);
  block.appendChild(descriptionsContainer);

  // Slide logic
  let currentSlide = 0;

  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    currentSlide = index;

    // Update slides
    const slideEls = slidesContainer.querySelectorAll('.sharing-carousel-slide');
    slideEls.forEach((el, i) => {
      el.classList.toggle('active', i === index);
    });

    // Update descriptions
    const descEls = descriptionsContainer.querySelectorAll('.sharing-carousel-desc');
    descEls.forEach((el, i) => {
      el.classList.toggle('active', i === index);
    });

    // Update arrow states
    prevBtn.classList.toggle('disabled', index === 0);
    nextBtn.classList.toggle('disabled', index === slides.length - 1);
  }

  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  // Init state
  goToSlide(0);
}
