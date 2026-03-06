export default function decorate(block) {
  // Get the single row containing all columns
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-links-row');
  }

  // Add column classes
  const columns = row ? row.querySelectorAll(':scope > div') : [];
  columns.forEach((col, index) => {
    col.classList.add('footer-links-col');
    if (index === 0) {
      col.classList.add('footer-links-brand');

      // Style the social links row
      const socialP = col.querySelectorAll('p');
      socialP.forEach((p) => {
        const links = p.querySelectorAll('a');
        if (links.length > 2) {
          p.classList.add('footer-social-links');
        }
      });
    } else {
      col.classList.add('footer-links-nav');
    }
  });
}
