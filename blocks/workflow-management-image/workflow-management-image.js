export default function decorate(block) {
  // Get all rows
  const rows = [...block.children];
  if (rows.length === 0) return;

  // Row 1: Main hero image
  const mainRow = rows[0];
  const mainPicture = mainRow.querySelector('picture');
  if (mainPicture) {
    mainRow.classList.add('workflow-management-image-main');
  }

  // Create shadow wrapper for decorative images
  if (rows.length > 1) {
    const shadowWrapper = document.createElement('div');
    shadowWrapper.classList.add('workflow-management-image-shadows');

    // Row 2: Shadow bottom-left
    if (rows[1]) {
      rows[1].classList.add('workflow-management-image-shadow', 'shadow-bottom-left');
      shadowWrapper.append(rows[1]);
    }

    // Row 3: Shadow bottom-middle
    if (rows[2]) {
      rows[2].classList.add('workflow-management-image-shadow', 'shadow-bottom-middle');
      shadowWrapper.append(rows[2]);
    }

    // Row 4: Shadow bottom-right
    if (rows[3]) {
      rows[3].classList.add('workflow-management-image-shadow', 'shadow-bottom-right');
      shadowWrapper.append(rows[3]);
    }

    // Row 5: Shadow top-right
    if (rows[4]) {
      rows[4].classList.add('workflow-management-image-shadow', 'shadow-top-right');
      shadowWrapper.append(rows[4]);
    }

    // Row 6: Shadow middle-right
    if (rows[5]) {
      rows[5].classList.add('workflow-management-image-shadow', 'shadow-middle-right');
      shadowWrapper.append(rows[5]);
    }

    block.append(shadowWrapper);
  }
}
