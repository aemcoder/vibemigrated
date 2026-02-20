export default function decorate(block) {
  const slides = [...block.children];
  if (slides.length === 0) return;

  // Create carousel viewport (image area)
  const viewport = document.createElement('div');
  viewport.classList.add('carousel-presentations-viewport');

  // Create glass wrapper for the image area
  const glassWrapper = document.createElement('div');
  glassWrapper.classList.add('carousel-presentations-glass');

  const slidesContainer = document.createElement('div');
  slidesContainer.classList.add('carousel-presentations-slides');

  // Create descriptions row
  const descriptionsRow = document.createElement('div');
  descriptionsRow.classList.add('carousel-presentations-descriptions');

  slides.forEach((slide, index) => {
    const cols = [...slide.children];
    const imageCol = cols[0];
    const textCol = cols[1];

    // Create slide image panel
    const slidePanel = document.createElement('div');
    slidePanel.classList.add('carousel-presentations-slide');
    if (index === 0) slidePanel.classList.add('active');

    const picture = imageCol.querySelector('picture');
    if (picture) {
      slidePanel.appendChild(picture.cloneNode(true));
    }

    slidesContainer.appendChild(slidePanel);

    // Create description button
    const descBtn = document.createElement('button');
    descBtn.classList.add('carousel-presentations-desc');
    if (index === 0) descBtn.classList.add('active');

    const heading = textCol.querySelector('h6, h5, h4, h3, h2, h1');
    const paragraph = textCol.querySelector('p');

    if (heading) {
      const h = document.createElement('h6');
      h.textContent = heading.textContent;
      descBtn.appendChild(h);
    }
    if (paragraph) {
      const p = document.createElement('p');
      p.textContent = paragraph.textContent;
      descBtn.appendChild(p);
    }

    descBtn.addEventListener('click', () => {
      // Update active slide
      slidesContainer.querySelectorAll('.carousel-presentations-slide').forEach((s) => s.classList.remove('active'));
      slidesContainer.children[index].classList.add('active');

      // Update active description
      descriptionsRow.querySelectorAll('.carousel-presentations-desc').forEach((d) => d.classList.remove('active'));
      descBtn.classList.add('active');
    });

    descriptionsRow.appendChild(descBtn);

    // Remove original slide row
    slide.remove();
  });

  // Create navigation arrows
  const arrowsContainer = document.createElement('div');
  arrowsContainer.classList.add('carousel-presentations-arrows');

  const prevBtn = document.createElement('button');
  prevBtn.classList.add('carousel-presentations-arrow', 'carousel-presentations-arrow-prev');
  prevBtn.setAttribute('aria-label', 'Go to previous slide');
  prevBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 44"><path fill="#FCFCFC" fill-rule="evenodd" d="M18.68 22.764h8.526a.78.78 0 1 0 0-1.56H18.68l2.769-2.77a.78.78 0 0 0-1.103-1.103l-4.101 4.101a.78.78 0 0 0 0 1.104l4.1 4.1a.78.78 0 0 0 1.104-1.103z" clip-rule="evenodd"/></svg>';

  const nextBtn = document.createElement('button');
  nextBtn.classList.add('carousel-presentations-arrow', 'carousel-presentations-arrow-next');
  nextBtn.setAttribute('aria-label', 'Go to next slide');
  nextBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 44"><path fill="#FCFCFC" fill-rule="evenodd" d="M25.323 22.765h-8.527a.78.78 0 0 1 0-1.56h8.526l-2.769-2.77a.78.78 0 0 1 1.103-1.103l4.101 4.101a.78.78 0 0 1 0 1.103l-4.1 4.101a.78.78 0 0 1-1.104-1.103z" clip-rule="evenodd"/></svg>';

  function navigateSlide(direction) {
    const allSlides = slidesContainer.querySelectorAll('.carousel-presentations-slide');
    const allDescs = descriptionsRow.querySelectorAll('.carousel-presentations-desc');
    let currentIndex = 0;
    allSlides.forEach((s, i) => {
      if (s.classList.contains('active')) currentIndex = i;
    });

    let newIndex = currentIndex + direction;
    if (newIndex < 0) newIndex = allSlides.length - 1;
    if (newIndex >= allSlides.length) newIndex = 0;

    allSlides.forEach((s) => s.classList.remove('active'));
    allDescs.forEach((d) => d.classList.remove('active'));
    allSlides[newIndex].classList.add('active');
    allDescs[newIndex].classList.add('active');
  }

  prevBtn.addEventListener('click', () => navigateSlide(-1));
  nextBtn.addEventListener('click', () => navigateSlide(1));

  arrowsContainer.appendChild(prevBtn);
  arrowsContainer.appendChild(nextBtn);

  glassWrapper.appendChild(slidesContainer);
  viewport.appendChild(glassWrapper);
  viewport.appendChild(arrowsContainer);

  block.appendChild(viewport);
  block.appendChild(descriptionsRow);
}
