export default function decorate(block) {
  // The block has one row with three columns: logo, links, copyright
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = row.querySelectorAll(':scope > div');

  // Add semantic classes
  if (cols[0]) cols[0].classList.add('footer-legal-logo');
  if (cols[1]) cols[1].classList.add('footer-legal-links');
  if (cols[2]) cols[2].classList.add('footer-legal-copyright');

  // Hide the "utility links" heading visually (it's for screen readers only)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }
}
