export default function decorate(block) {
  const rows = [...block.children];

  // Create two-column wrapper
  const wrapper = document.createElement('div');
  wrapper.classList.add('trending-story-layout');

  const leftCol = document.createElement('div');
  leftCol.classList.add('trending-story-featured');

  const rightCol = document.createElement('div');
  rightCol.classList.add('trending-story-articles');

  rows.forEach((row) => {
    const cols = [...row.children];

    if (row.classList.contains('trending-story-feature-row')) {
      // Featured story row goes to the left column
      leftCol.append(row);
    } else if (row.classList.contains('trending-story-article-row')) {
      // Article card rows go to the right column
      row.classList.add('article-card');
      rightCol.append(row);
    } else if (row.classList.contains('trending-story-heading-row')) {
      // "Featured articles" heading row goes to right column top
      rightCol.prepend(row);
    } else if (row.classList.contains('trending-story-cta-row')) {
      // CTA button row goes to right column bottom
      rightCol.append(row);
    } else {
      // Fallback: determine by content
      const hasImg = cols.some((col) => col.querySelector('picture'));
      const isButton = cols.some((col) => col.querySelector('.button'));
      const headingOnly = cols.length === 1 && cols[0].querySelector('h2') && !hasImg;

      if (headingOnly && !leftCol.hasChildNodes()) {
        // First heading-only row is the featured heading — skip, it's in the feature row
        leftCol.append(row);
      } else if (headingOnly) {
        rightCol.prepend(row);
      } else if (isButton) {
        rightCol.append(row);
      } else if (!leftCol.querySelector('picture') && hasImg) {
        leftCol.append(row);
      } else {
        row.classList.add('article-card');
        rightCol.append(row);
      }
    }
  });

  // Optimize images
  block.querySelectorAll('img').forEach((img) => {
    const pic = img.closest('picture');
    if (pic) {
      const imgLink = pic.parentElement?.querySelector('a');
      if (imgLink) {
        imgLink.textContent = '';
        imgLink.append(pic);
      }
    }
  });

  wrapper.append(leftCol, rightCol);
  block.textContent = '';
  block.append(wrapper);
}
