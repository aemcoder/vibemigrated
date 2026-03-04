function updateActiveSlide(block, index) {
  const slides = block.querySelectorAll('.image-block-slide');
  const indicators = block.querySelectorAll('.image-block-indicator');

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    slide.setAttribute('aria-hidden', i !== index);
  });

  indicators.forEach((indicator, i) => {
    indicator.classList.toggle('active', i === index);
    indicator.setAttribute('aria-selected', i === index);
  });

  block.dataset.activeSlide = index;
}

function createIndicators(block, count) {
  const pagination = document.createElement('div');
  pagination.classList.add('image-block-pagination');

  const indicators = document.createElement('div');
  indicators.classList.add('image-block-indicators');

  for (let i = 0; i < count; i++) {
    const indicator = document.createElement('div');
    indicator.classList.add('image-block-indicator');
    if (i === 0) indicator.classList.add('active');
    indicator.setAttribute('role', 'tab');
    indicator.setAttribute('aria-selected', i === 0);
    indicator.setAttribute('tabindex', i === 0 ? '0' : '-1');
    indicator.addEventListener('click', () => {
      updateActiveSlide(block, i);
      resetAutoplay(block);
    });
    indicators.appendChild(indicator);
  }

  pagination.appendChild(indicators);
  return pagination;
}

let autoplayInterval;

function startAutoplay(block, count) {
  autoplayInterval = setInterval(() => {
    const current = parseInt(block.dataset.activeSlide || '0', 10);
    const next = (current + 1) % count;
    updateActiveSlide(block, next);
  }, 5000);
}

function resetAutoplay(block) {
  const count = block.querySelectorAll('.image-block-slide').length;
  clearInterval(autoplayInterval);
  startAutoplay(block, count);
}

export default function decorate(block) {
  // Add container class to parent section for full-bleed dark background
  const section = block.closest('.section');
  if (section) {
    section.classList.add('image-block-container');
  }

  const rows = [...block.children];
  const slidesWrapper = document.createElement('div');
  slidesWrapper.classList.add('image-block-slides');

  rows.forEach((row, index) => {
    const slide = document.createElement('div');
    slide.classList.add('image-block-slide');
    if (index === 0) slide.classList.add('active');
    slide.setAttribute('aria-hidden', index !== 0);

    const cols = [...row.children];

    // Column 1: Image
    if (cols[0]) {
      const mediaWrapper = document.createElement('div');
      mediaWrapper.classList.add('image-block-media');
      mediaWrapper.innerHTML = cols[0].innerHTML;
      slide.appendChild(mediaWrapper);
    }

    // Column 2: Content
    if (cols[1]) {
      const contentWrapper = document.createElement('div');
      contentWrapper.classList.add('image-block-content');

      const textWrapper = document.createElement('div');
      textWrapper.classList.add('image-block-text');

      const children = [...cols[1].children];
      children.forEach((child) => {
        if (child.tagName === 'H2' || child.tagName === 'H3' || (child.tagName === 'P' && !child.querySelector('a'))) {
          textWrapper.appendChild(child.cloneNode(true));
        } else if (child.tagName === 'P' && child.querySelector('a')) {
          const link = child.querySelector('a');
          if (link) {
            link.classList.add('image-block-cta');
            contentWrapper.appendChild(link.cloneNode(true));
          }
        }
      });

      contentWrapper.insertBefore(textWrapper, contentWrapper.firstChild);
      slide.appendChild(contentWrapper);
    }

    slidesWrapper.appendChild(slide);
  });

  block.textContent = '';
  block.appendChild(slidesWrapper);

  // Add pagination indicators
  const pagination = createIndicators(block, rows.length);
  block.appendChild(pagination);

  block.dataset.activeSlide = '0';

  // Start autoplay
  startAutoplay(block, rows.length);
}
