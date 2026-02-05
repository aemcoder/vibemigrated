export default function decorate(block) {
  // Check if this is a side-by-side hero (has two columns)
  const rows = [...block.children];

  if (rows.length >= 2) {
    // Side-by-side hero variant
    block.classList.add('hero-side-by-side');

    const contentRow = rows[0];
    const mediaRow = rows[1];

    // Set up content wrapper
    contentRow.classList.add('hero-content');

    // Set up media wrapper with glass effect
    mediaRow.classList.add('hero-media');

    // Find and wrap the media in a glass container
    const mediaPicture = mediaRow.querySelector('picture');
    if (mediaPicture) {
      const glassWrapper = document.createElement('div');
      glassWrapper.classList.add('hero-glass-frame');
      mediaPicture.parentNode.insertBefore(glassWrapper, mediaPicture);
      glassWrapper.appendChild(mediaPicture);
    }

    // Process buttons in content area
    const buttonContainer = contentRow.querySelector('.button-container');
    if (buttonContainer) {
      const buttons = contentRow.querySelectorAll('.button-container');
      if (buttons.length > 0) {
        const buttonGroup = document.createElement('div');
        buttonGroup.classList.add('hero-button-group');
        buttons.forEach((btn, index) => {
          if (index === 0) {
            btn.querySelector('a')?.classList.add('button-primary');
          } else {
            btn.querySelector('a')?.classList.add('button-glass');
          }
          buttonGroup.appendChild(btn);
        });
        contentRow.querySelector('div')?.appendChild(buttonGroup);
      }
    }
  }
}
