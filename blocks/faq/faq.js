export default async function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    const cells = [...row.children];
    const firstCell = cells[0];

    // Check if this row is a category heading (has h3, only one cell or one meaningful cell)
    const h3 = firstCell?.querySelector('h3');
    if (h3 && cells.length <= 2) {
      // If second cell is empty or doesn't have meaningful content
      const secondCell = cells[1];
      if (!secondCell || !secondCell.textContent.trim()) {
        row.classList.add('faq-category');
        return;
      }
    }

    // Check if this is the main heading row (has h2)
    const h2 = firstCell?.querySelector('h2');
    if (h2) {
      row.classList.add('faq-heading');
      return;
    }

    // Check if this is a question/answer row (has h4 in first cell)
    const h4 = firstCell?.querySelector('h4');
    if (h4 && cells.length >= 2) {
      row.classList.add('faq-item');

      // Add click handler to toggle
      const questionCell = cells[0];
      questionCell.addEventListener('click', () => {
        row.classList.toggle('open');
      });

      // Make the question focusable and keyboard accessible
      questionCell.setAttribute('role', 'button');
      questionCell.setAttribute('tabindex', '0');
      questionCell.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          row.classList.toggle('open');
        }
      });
    }
  });
}
