export default function decorate(block) {
  // Each direct child div is a row; the first row contains all link group columns
  const row = block.children[0];
  if (!row) return;

  // Create a wrapper for the link columns
  const columnsWrapper = document.createElement('div');
  columnsWrapper.classList.add('footer-navigation-columns');

  // Process each column (link group)
  [...row.children].forEach((col) => {
    const column = document.createElement('div');
    column.classList.add('footer-navigation-column');

    // First <p> becomes the category label
    const label = col.querySelector('p');
    if (label) {
      label.classList.add('footer-navigation-label');
      column.append(label);
    }

    // The <ul> becomes the links list
    const list = col.querySelector('ul');
    if (list) {
      list.classList.add('footer-navigation-links');
      column.append(list);
    }

    columnsWrapper.append(column);
  });

  block.textContent = '';
  block.append(columnsWrapper);
}
