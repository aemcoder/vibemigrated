export default function decorate(block) {
  // The block has one row with two columns: left (copyright/links) and right (social icons)
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-legal-row');
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length >= 1) {
      cols[0].classList.add('footer-legal-info');
    }
    if (cols.length >= 2) {
      cols[1].classList.add('footer-legal-socials');
    }
  }

  // Make the cookie preferences link behave as a button
  const cookieLink = block.querySelector('#manage-cookies');
  if (cookieLink) {
    cookieLink.addEventListener('click', (e) => {
      e.preventDefault();
      // Trigger cookie consent manager if available
      if (window.adobePrivacy) {
        window.adobePrivacy.showPreferenceCenter();
      }
    });
  }
}
