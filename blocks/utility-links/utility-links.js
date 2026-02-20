export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];

  // Add semantic classes for styling hooks
  if (cols[0]) cols[0].classList.add('utility-links-logo');
  if (cols[1]) cols[1].classList.add('utility-links-nav');
  if (cols[2]) cols[2].classList.add('utility-links-copyright');

  // Hide the h4 heading visually (screen-reader only)
  const heading = block.querySelector('h4');
  if (heading) heading.classList.add('sr-only');
}
