export default function decorate(block) {
  // Simple footer links block — content is just paragraphs with text and links.
  // No structural transformation needed; CSS handles all styling.
  const wrapper = block.querySelector(':scope > div');
  if (wrapper) {
    wrapper.classList.add('footer-links-content');
  }
}
