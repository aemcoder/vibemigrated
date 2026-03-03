export default function decorate(block) {
  // Get all rows (direct children divs)
  const rows = [...block.children];

  // Create a wrapper for the multi-column layout
  const wrapper = document.createElement('div');
  wrapper.classList.add('footer-navigation-links-wrapper');

  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      const column = document.createElement('div');
      column.classList.add('footer-navigation-links-column');

      // Move all children from the original column
      while (col.firstChild) {
        column.appendChild(col.firstChild);
      }

      // Check if this is the "Contact us" column (first column with large heading)
      const heading = column.querySelector('h2');
      if (heading && heading.textContent.trim().toLowerCase() === 'contact us') {
        column.classList.add('footer-navigation-links-column--contact');
      }

      wrapper.appendChild(column);
    });
  });

  // Clear block and append the wrapper
  block.textContent = '';
  block.appendChild(wrapper);
}
