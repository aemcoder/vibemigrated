export default function decorate(block) {
  // The block has a single row with 3 columns: logo, links, copyright
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-links-row');
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length >= 3) {
      cols[0].classList.add('footer-links-logo');
      cols[1].classList.add('footer-links-nav');
      cols[2].classList.add('footer-links-copyright');
    }
  }

  // Remove any wrapping <p> around the image to avoid extra spacing
  const pic = block.querySelector('picture');
  if (pic && pic.parentElement.tagName === 'P') {
    pic.parentElement.replaceWith(pic);
  }
}
