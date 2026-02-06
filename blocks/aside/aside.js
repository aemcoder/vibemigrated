/**
 * Aside block - App screenshot carousel
 * Displays a carousel of app screenshots with auto-rotation
 */

function createNavigationDots(block, slides) {
  const dotsContainer = document.createElement('div');
  dotsContainer.className = 'aside-dots';

  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'aside-dot';
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      goToSlide(block, index);
    });
    dotsContainer.appendChild(dot);
  });

  return dotsContainer;
}

function goToSlide(block, index) {
  const carousel = block.querySelector('.aside-carousel');
  const slides = block.querySelectorAll('.aside-slide');
  const dots = block.querySelectorAll('.aside-dot');

  if (!carousel || !slides.length) return;

  // Update carousel position
  carousel.style.transform = `translateX(-${index * 100}%)`;

  // Update active states
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  // Store current index
  block.dataset.currentSlide = index;
}

function startAutoplay(block, interval = 4000) {
  const slides = block.querySelectorAll('.aside-slide');
  if (slides.length <= 1) return;

  const autoplay = setInterval(() => {
    const currentSlide = parseInt(block.dataset.currentSlide || 0, 10);
    const nextSlide = (currentSlide + 1) % slides.length;
    goToSlide(block, nextSlide);
  }, interval);

  // Pause on hover
  block.addEventListener('mouseenter', () => clearInterval(autoplay));
  block.addEventListener('mouseleave', () => startAutoplay(block, interval));

  return autoplay;
}

export default function decorate(block) {
  const rows = [...block.children];

  // Create carousel structure
  const carouselWrapper = document.createElement('div');
  carouselWrapper.className = 'aside-carousel-wrapper';

  const carousel = document.createElement('div');
  carousel.className = 'aside-carousel';

  // Process each row as a slide
  rows.forEach((row, index) => {
    const slide = document.createElement('div');
    slide.className = 'aside-slide';
    if (index === 0) slide.classList.add('active');

    // Get the picture element from the row
    const picture = row.querySelector('picture');
    if (picture) {
      slide.appendChild(picture.cloneNode(true));
    }

    carousel.appendChild(slide);
  });

  carouselWrapper.appendChild(carousel);

  // Create navigation dots
  const dots = createNavigationDots(block, rows);

  // Clear block and add new structure
  block.textContent = '';
  block.appendChild(carouselWrapper);
  block.appendChild(dots);

  // Initialize
  block.dataset.currentSlide = 0;

  // Start autoplay
  startAutoplay(block, 4000);
}
