export default function decorate(block) {
  // Identify content elements
  const rows = [...block.children];

  if (rows.length > 0) {
    const contentRow = rows[0];
    const contentCol = contentRow.firstElementChild;

    if (contentCol) {
      contentCol.classList.add('callout-cta-content');

      // Style eyebrow paragraph
      const paragraphs = contentCol.querySelectorAll('p');
      const heading = contentCol.querySelector('h1, h2, h3');

      paragraphs.forEach((p) => {
        // Eyebrow is the paragraph before the heading with all-caps short text
        if (heading && p.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING) {
          if (p.textContent.trim().length < 50 && !p.querySelector('a')) {
            p.classList.add('callout-cta-eyebrow');
          }
        }

        // Button paragraph contains the CTA link
        const link = p.querySelector('a');
        if (link) {
          p.classList.add('callout-cta-button-wrapper');
          link.classList.add('callout-cta-button');

          // Add arrow span
          const arrow = document.createElement('span');
          arrow.classList.add('callout-cta-arrow');
          arrow.textContent = '→';
          link.appendChild(arrow);
        }
      });
    }
  }
}
