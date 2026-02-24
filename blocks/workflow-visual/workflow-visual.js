export default function decorate(block) {
  // Structure: row 1 = main media, row 2 = bottom shadows, row 3 = right shadows
  const rows = [...block.children];
  if (rows.length < 1) return;

  // Create wrapper structure
  const wrapper = document.createElement('div');
  wrapper.className = 'workflow-visual-wrapper';

  // Media container (row 1)
  const mediaRow = rows[0];
  const mediaContainer = document.createElement('div');
  mediaContainer.className = 'workflow-visual-media';

  const glassWrapper = document.createElement('div');
  glassWrapper.className = 'workflow-visual-glass';

  // Get the main image
  const mainPic = mediaRow.querySelector('picture');
  if (mainPic) {
    glassWrapper.appendChild(mainPic.cloneNode(true));
  }
  mediaContainer.appendChild(glassWrapper);

  // Shadow container
  const shadowContainer = document.createElement('div');
  shadowContainer.className = 'workflow-visual-shadows';

  // Bottom shadows (row 2)
  if (rows.length > 1) {
    const bottomRow = rows[1];
    const bottomShadow = document.createElement('div');
    bottomShadow.className = 'workflow-visual-shadow-bottom';

    const pics = bottomRow.querySelectorAll('picture');
    const positions = ['bottom-left', 'bottom-middle', 'bottom-right'];
    pics.forEach((pic, i) => {
      const shadowPart = document.createElement('div');
      shadowPart.className = `workflow-visual-shadow-${positions[i] || 'extra'}`;
      shadowPart.appendChild(pic.cloneNode(true));
      bottomShadow.appendChild(shadowPart);
    });
    shadowContainer.appendChild(bottomShadow);
  }

  // Right shadows (row 3)
  if (rows.length > 2) {
    const rightRow = rows[2];
    const rightShadow = document.createElement('div');
    rightShadow.className = 'workflow-visual-shadow-right';

    const pics = rightRow.querySelectorAll('picture');
    const positions = ['top-right', 'middle-right'];
    pics.forEach((pic, i) => {
      const shadowPart = document.createElement('div');
      shadowPart.className = `workflow-visual-shadow-${positions[i] || 'extra'}`;
      shadowPart.appendChild(pic.cloneNode(true));
      rightShadow.appendChild(shadowPart);
    });
    shadowContainer.appendChild(rightShadow);
  }

  wrapper.appendChild(mediaContainer);
  wrapper.appendChild(shadowContainer);

  // Clear block and append new structure
  block.textContent = '';
  block.appendChild(wrapper);
}
