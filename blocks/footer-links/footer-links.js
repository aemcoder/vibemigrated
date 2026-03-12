export default function decorate(block) {
  // The footer-links block renders a simple horizontal separator line.
  // The block contains an <hr> element that serves as a visual divider.
  const hr = block.querySelector('hr');
  if (hr) {
    hr.classList.add('footer-links-separator');
  }
}
