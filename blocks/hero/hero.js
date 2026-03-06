export default function decorate(block) {
  // Get all rows from block
  const rows = [...block.children];
  if (rows.length < 2) return;

  // Row 1 = text content, Row 2 = images
  const textRow = rows[0];
  const imageRow = rows[1];

  // Build two-column layout
  const wrapper = document.createElement('div');
  wrapper.classList.add('hero-layout');

  // Left column: text content
  const leftCol = document.createElement('div');
  leftCol.classList.add('hero-text');

  // Move all content from text row's first column
  const textCol = textRow.querySelector(':scope > div');
  if (textCol) {
    while (textCol.firstChild) {
      leftCol.appendChild(textCol.firstChild);
    }
  }

  // Process buttons - wrap individual button paragraphs into a button-group
  const buttonParagraphs = leftCol.querySelectorAll('p.button-wrapper');
  if (buttonParagraphs.length > 0) {
    const buttonGroup = document.createElement('div');
    buttonGroup.classList.add('hero-button-group');
    buttonParagraphs.forEach((p) => {
      const link = p.querySelector('a');
      if (link) {
        buttonGroup.appendChild(link);
      }
      p.remove();
    });
    leftCol.appendChild(buttonGroup);
  }

  // Right column: image grid
  const rightCol = document.createElement('div');
  rightCol.classList.add('hero-images');

  // Collect all images from the image row columns
  const imageCols = [...imageRow.querySelectorAll(':scope > div')];
  imageCols.forEach((col) => {
    const picture = col.querySelector('picture');
    if (picture) {
      const imageCard = document.createElement('div');
      imageCard.classList.add('hero-image-card');
      imageCard.appendChild(picture);
      rightCol.appendChild(imageCard);
    }
  });

  wrapper.appendChild(leftCol);
  wrapper.appendChild(rightCol);

  // Clear block and add new structure
  block.textContent = '';
  block.appendChild(wrapper);
}
