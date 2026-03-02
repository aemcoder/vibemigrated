export default function decorate(block) {
  // Get the content column
  const row = block.querySelector(':scope > div');
  const col = row?.querySelector(':scope > div');
  if (!col) return;

  // Find the picture and promote it to block level for absolute positioning
  const picture = col.querySelector('picture');
  if (picture) {
    const picWrapper = picture.closest('p') || picture.parentElement;
    // Move picture out of the content flow, directly into the block
    block.prepend(picture);
    // Remove empty wrapper paragraph if it exists
    if (picWrapper && picWrapper.tagName === 'P' && !picWrapper.textContent.trim()) {
      picWrapper.remove();
    }
  }

  // Wrap remaining content for positioning
  col.classList.add('hero-content');

  // Style CTA links
  const links = col.querySelectorAll('a');
  links.forEach((link) => {
    link.classList.add('hero-cta');
    // Remove EDS default button classes if present
    link.classList.remove('button', 'primary', 'secondary');
    const wrapper = link.closest('.button-container');
    if (wrapper) {
      wrapper.classList.add('hero-cta-wrapper');
    }
  });
}
