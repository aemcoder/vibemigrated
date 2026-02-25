export default function decorate(block) {
  // The block has one row with three cells: logo, links, copyright
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cells = row.querySelectorAll(':scope > div');
  if (cells.length >= 3) {
    cells[0].classList.add('footer-legal-logo');
    cells[1].classList.add('footer-legal-links');
    cells[2].classList.add('footer-legal-copyright');
  }

  // Hide the heading if present (it's a utility label, not visible in original)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.remove();
  }
}
