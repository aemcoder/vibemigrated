/**
 * Footer Below Block - displays website credit/attribution text
 * @param {Element} block The footer-below block element
 */
export default function decorate(block) {
  // Get the paragraph content from the block
  const paragraph = block.querySelector('p');
  if (paragraph) {
    paragraph.classList.add('footer-below-text');
  }

  // Ensure links open in new tab with proper security
  const links = block.querySelectorAll('a');
  links.forEach((link) => {
    if (link.getAttribute('target') === '_blank') {
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });
}
