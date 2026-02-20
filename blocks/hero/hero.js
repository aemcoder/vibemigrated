export default function decorate(block) {
  // Expect two columns: text content (col 1) and media (col 2)
  const rows = [...block.children];
  if (rows.length === 0) return;

  const row = rows[0];
  const cols = [...row.children];

  if (cols.length >= 2) {
    const textCol = cols[0];
    const mediaCol = cols[1];

    textCol.classList.add('hero-content');
    mediaCol.classList.add('hero-media');

    // Wrap buttons in a button group container
    const buttonParagraphs = textCol.querySelectorAll('.button-wrapper');
    if (buttonParagraphs.length > 0) {
      const buttonGroup = document.createElement('div');
      buttonGroup.classList.add('hero-button-group');
      buttonParagraphs.forEach((p) => {
        buttonGroup.append(p);
      });
      textCol.append(buttonGroup);
    }

    // Add glass wrapper around media image
    const mediaPic = mediaCol.querySelector('picture');
    if (mediaPic) {
      const glassWrapper = document.createElement('div');
      glassWrapper.classList.add('hero-glass');
      mediaPic.parentElement.replaceChild(glassWrapper, mediaPic);
      glassWrapper.append(mediaPic);
    }
  }
}
