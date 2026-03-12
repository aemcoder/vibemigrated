export default function decorate(block) {
  // The block contains a single row with 4 column divs
  // Each column has an h3 heading and a ul with links
  const row = block.querySelector(':scope > div');
  if (!row) return;

  // Add wrapper class for layout
  row.classList.add('company-info-columns');

  // Process each column
  const columns = row.querySelectorAll(':scope > div');
  columns.forEach((col) => {
    col.classList.add('company-info-column');

    // Style the heading
    const heading = col.querySelector('h3');
    if (heading) {
      heading.classList.add('company-info-heading');
    }

    // Style the list
    const list = col.querySelector('ul');
    if (list) {
      list.classList.add('company-info-links');
    }
  });
}
