export default function decorate(block) {
  // The block has one row with 3 columns: logo | nav links | copyright
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.querySelectorAll(':scope > div')];

  // Label each column for targeted styling
  if (cols[0]) cols[0].classList.add('footer-bottom-logo');
  if (cols[1]) cols[1].classList.add('footer-bottom-nav');
  if (cols[2]) cols[2].classList.add('footer-bottom-copyright');

  // Visually hide the h4 "Utility links" heading (present for accessibility only)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('visually-hidden');
  }

  // Wrap the nav ul in a <nav> landmark for accessibility
  const ul = block.querySelector('ul');
  if (ul) {
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Footer utility links');
    ul.parentNode.insertBefore(nav, ul);
    nav.appendChild(ul);
  }
}
