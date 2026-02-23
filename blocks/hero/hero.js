export default function decorate(block) {
  const rows = [...block.children];

  // Create two-column layout
  const contentCol = document.createElement('div');
  contentCol.classList.add('hero-content');

  const imageCol = document.createElement('div');
  imageCol.classList.add('hero-images');

  rows.forEach((row) => {
    const cell = row.querySelector(':scope > div');
    if (!cell) return;

    const pictures = cell.querySelectorAll('picture');
    const links = cell.querySelectorAll('a');

    if (pictures.length > 0) {
      // Images row — move each picture wrapper to the image column
      [...cell.children].forEach((child) => imageCol.append(child));
    } else if (links.length > 0 && !cell.querySelector('h1, h2, h3')) {
      // Buttons row
      const btnGroup = document.createElement('div');
      btnGroup.classList.add('hero-button-group');
      [...cell.children].forEach((child) => btnGroup.append(child));
      contentCol.append(btnGroup);
    } else {
      // Text content row (heading + description)
      [...cell.children].forEach((child) => contentCol.append(child));
    }
    row.remove();
  });

  block.append(contentCol);
  block.append(imageCol);
}
