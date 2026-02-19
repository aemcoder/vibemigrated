export default function decorate(block) {
  // Find the eyebrow paragraph and add the eyebrow class
  const paragraphs = block.querySelectorAll('p');
  paragraphs.forEach((p) => {
    if (p.classList.contains('eyebrow') || (p.textContent === p.textContent.toUpperCase() && !p.querySelector('a'))) {
      p.classList.add('calout-cta-eyebrow');
    }
  });

  // Find the CTA button link and wrap it properly
  const buttonLink = block.querySelector('a.button');
  if (buttonLink) {
    buttonLink.classList.add('calout-cta-button');
    // Remove default button classes that conflict with ghost styling
    buttonLink.classList.remove('primary', 'accent');
  }

  // Add wrapper class for content alignment
  const contentWrapper = block.querySelector(':scope > div > div');
  if (contentWrapper) {
    contentWrapper.classList.add('calout-cta-content');
  }
}
