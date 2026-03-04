export default function decorate(block) {
  // Get the first (and only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = row.querySelectorAll(':scope > div');

  // First column: logo + links
  if (cols[0]) {
    cols[0].classList.add('footer-legal-main');

    // Find the logo image and wrap it
    const pic = cols[0].querySelector('picture');
    if (pic) {
      const logoWrapper = document.createElement('div');
      logoWrapper.classList.add('footer-legal-logo');
      pic.parentElement.insertBefore(logoWrapper, pic);
      logoWrapper.appendChild(pic);
    }

    // Hide the h4 heading (screen-reader only label)
    const heading = cols[0].querySelector('h4');
    if (heading) {
      heading.classList.add('sr-only');
    }

    // Find the links list and mark it
    const ul = cols[0].querySelector('ul');
    if (ul) {
      ul.classList.add('footer-legal-links');
    }
  }

  // Second column: copyright
  if (cols[1]) {
    cols[1].classList.add('footer-legal-copyright');
  }
}
