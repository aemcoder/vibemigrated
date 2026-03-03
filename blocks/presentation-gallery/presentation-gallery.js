export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  // Build carousel structure
  const wrapper = document.createElement('div');
  wrapper.className = 'presentation-gallery-wrapper';

  // Slides container
  const slidesViewport = document.createElement('div');
  slidesViewport.className = 'presentation-gallery-viewport';

  const slidesTrack = document.createElement('div');
  slidesTrack.className = 'presentation-gallery-track';

  // Descriptions container
  const descriptionsContainer = document.createElement('div');
  descriptionsContainer.className = 'presentation-gallery-descriptions';

  rows.forEach((row, index) => {
    const cols = [...row.children];

    // Slide (image)
    const slide = document.createElement('div');
    slide.className = 'presentation-gallery-slide';
    if (index === 0) slide.classList.add('active');

    if (cols[0]) {
      const pic = cols[0].querySelector('picture');
      if (pic) slide.appendChild(pic.cloneNode(true));
    }
    slidesTrack.appendChild(slide);

    // Description tout
    const tout = document.createElement('button');
    tout.className = 'presentation-gallery-tout';
    if (index === 0) tout.classList.add('active');
    tout.setAttribute('aria-label', `Show slide ${index + 1}`);

    if (cols[1]) {
      const heading = cols[1].querySelector('h2, h3, h4, h5, h6');
      const paragraph = cols[1].querySelector('p');
      if (heading) {
        const h = document.createElement('h6');
        h.textContent = heading.textContent;
        tout.appendChild(h);
      }
      if (paragraph) {
        const p = document.createElement('p');
        p.textContent = paragraph.textContent;
        tout.appendChild(p);
      }
    }

    tout.addEventListener('click', () => {
      showSlide(index);
    });

    descriptionsContainer.appendChild(tout);
  });

  slidesViewport.appendChild(slidesTrack);

  // Navigation arrows
  const arrowsContainer = document.createElement('div');
  arrowsContainer.className = 'presentation-gallery-arrows';

  const prevBtn = document.createElement('button');
  prevBtn.className = 'presentation-gallery-arrow prev';
  prevBtn.setAttribute('aria-label', 'Go to previous slide');
  prevBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 44"><path fill="#FCFCFC" fill-rule="evenodd" d="M18.68 22.764h8.526a.78.78 0 1 0 0-1.56H18.68l2.769-2.77a.78.78 0 0 0-1.103-1.103l-4.101 4.101a.78.78 0 0 0 0 1.104l4.1 4.1a.78.78 0 0 0 1.104-1.103z" clip-rule="evenodd"></path></svg>';

  const nextBtn = document.createElement('button');
  nextBtn.className = 'presentation-gallery-arrow next';
  nextBtn.setAttribute('aria-label', 'Go to next slide');
  nextBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 44"><path fill="#FCFCFC" fill-rule="evenodd" d="M25.323 22.765h-8.527a.78.78 0 0 1 0-1.56h8.526l-2.769-2.77a.78.78 0 0 1 1.103-1.103l4.101 4.101a.78.78 0 0 1 0 1.103l-4.1 4.101a.78.78 0 0 1-1.104-1.103z" clip-rule="evenodd"></path></svg>';

  arrowsContainer.appendChild(prevBtn);
  arrowsContainer.appendChild(nextBtn);

  let currentSlide = 0;
  const totalSlides = rows.length;

  function showSlide(idx) {
    currentSlide = idx;
    const slides = slidesTrack.querySelectorAll('.presentation-gallery-slide');
    const touts = descriptionsContainer.querySelectorAll('.presentation-gallery-tout');

    slides.forEach((s, i) => {
      s.classList.toggle('active', i === idx);
    });
    touts.forEach((t, i) => {
      t.classList.toggle('active', i === idx);
    });

    slidesTrack.style.transform = `translateX(-${idx * 100}%)`;

    prevBtn.classList.toggle('disabled', idx === 0);
    nextBtn.classList.toggle('disabled', idx === totalSlides - 1);
  }

  prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) showSlide(currentSlide - 1);
  });

  nextBtn.addEventListener('click', () => {
    if (currentSlide < totalSlides - 1) showSlide(currentSlide + 1);
  });

  // Replace block content
  block.textContent = '';
  wrapper.appendChild(slidesViewport);
  wrapper.appendChild(arrowsContainer);
  wrapper.appendChild(descriptionsContainer);
  block.appendChild(wrapper);

  // Initialize first slide
  showSlide(0);
}
