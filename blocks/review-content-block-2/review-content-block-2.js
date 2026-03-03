export default function decorate(block) {
  // Get all rows in the block
  const rows = [...block.children];

  rows.forEach((row, index) => {
    row.classList.add('review-row');
    // Alternate layout: first row is text-left, second is text-right
    if (index % 2 === 0) {
      row.classList.add('text-left');
    } else {
      row.classList.add('text-right');
    }

    const columns = [...row.children];
    columns.forEach((col) => {
      // Determine if this is a text column or media column
      const hasImage = col.querySelector('picture');
      const hasHeading = col.querySelector('h2, h3');

      if (hasImage && !hasHeading) {
        col.classList.add('media-col');
      } else {
        col.classList.add('text-col');

        // Find and style the eyebrow
        const eyebrow = col.querySelector('p.eyebrow');
        if (eyebrow) {
          eyebrow.classList.add('eyebrow');
        }

        // Group touts: each h3 + following p(s) form a tout
        const children = [...col.children];
        let currentTout = null;
        const toutsContainer = document.createElement('div');
        toutsContainer.classList.add('touts-container');
        let foundFirstH3 = false;
        const preToutElements = [];

        children.forEach((child) => {
          if (child.tagName === 'H3') {
            foundFirstH3 = true;
            currentTout = document.createElement('div');
            currentTout.classList.add('tout');
            currentTout.appendChild(child);
            toutsContainer.appendChild(currentTout);
          } else if (currentTout && foundFirstH3) {
            // Check if this is a CTA link
            const link = child.querySelector('a');
            if (link) {
              link.classList.add('cta-link');
              child.classList.add('cta-wrapper');
            }
            currentTout.appendChild(child);
          } else {
            preToutElements.push(child);
          }
        });

        // Clear the column and rebuild
        col.innerHTML = '';
        preToutElements.forEach((el) => col.appendChild(el));
        if (toutsContainer.children.length > 0) {
          col.appendChild(toutsContainer);
        }
      }
    });
  });
}
