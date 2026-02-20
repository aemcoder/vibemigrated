export default function decorate(block) {
  // Process each row as a side-by-side section
  const rows = [...block.children];

  rows.forEach((row, index) => {
    row.classList.add('review-features-row');

    const cols = [...row.children];
    if (cols.length >= 2) {
      // Determine which column is text vs image
      const hasImagesFirst = cols[0].querySelector('picture');
      const textCol = hasImagesFirst ? cols[1] : cols[0];
      const imageCol = hasImagesFirst ? cols[0] : cols[1];

      textCol.classList.add('review-features-text');
      imageCol.classList.add('review-features-media');

      // No reversal needed — DOM order matches visual layout for both rows

      // Style eyebrow
      const eyebrow = textCol.querySelector('.eyebrow, p.eyebrow');
      if (eyebrow) {
        eyebrow.classList.add('review-features-eyebrow');
      }

      // Style touts (h3 + p pairs)
      const h3s = textCol.querySelectorAll('h3');
      h3s.forEach((h3) => {
        const wrapper = document.createElement('div');
        wrapper.classList.add('review-features-tout');
        h3.parentNode.insertBefore(wrapper, h3);
        wrapper.appendChild(h3);
        // Move the following paragraph into the wrapper
        const next = wrapper.nextElementSibling;
        if (next && next.tagName === 'P' && !next.querySelector('a')) {
          wrapper.appendChild(next);
        }
      });

      // Style CTA links
      const ctaLinks = textCol.querySelectorAll('a');
      ctaLinks.forEach((link) => {
        link.classList.add('review-features-cta');
        // Add arrow if not present
        if (!link.textContent.includes('→')) {
          link.textContent += ' →';
        }
      });

      // Handle images in media column - set up layered layout
      const pictures = imageCol.querySelectorAll('picture');
      if (pictures.length >= 2) {
        imageCol.classList.add('review-features-media-layered');
        pictures[0].classList.add('review-features-media-bg');
        pictures[1].classList.add('review-features-media-fg');
      }
    }
  });
}
