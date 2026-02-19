export default function decorate(block) {
  // Get all rows in the block
  const rows = [...block.children];

  rows.forEach((row) => {
    const cols = [...row.children];
    if (cols.length > 0) {
      const cell = cols[0];

      // Find the image and wrap it in a figure for styling
      const picture = cell.querySelector('picture');
      if (picture) {
        const figure = document.createElement('figure');
        figure.className = 'callout-background-image';
        picture.parentElement.replaceWith(figure);
        figure.append(picture);
      }

      // Wrap text content (heading + paragraphs) in a div
      const textElements = cell.querySelectorAll('h1, h2, h3, h4, h5, h6, p');
      if (textElements.length > 0) {
        const textWrapper = document.createElement('div');
        textWrapper.className = 'callout-background-text';
        // Move all text elements into wrapper
        [...textElements].forEach((el) => {
          // Skip elements already inside the figure
          if (!el.closest('.callout-background-image')) {
            textWrapper.append(el);
          }
        });
        cell.append(textWrapper);
      }
    }
  });
}
