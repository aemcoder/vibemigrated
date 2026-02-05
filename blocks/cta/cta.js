/**
 * CTA Block - Migrated from frame.io
 * Displays a text lockup with eyebrow, heading, and call-to-action button
 */
export default function decorate(block) {
  // Get the content rows
  const rows = [...block.children];

  rows.forEach((row) => {
    const text = row.textContent.trim();
    const hasLink = row.querySelector('a');
    const hasHeading = row.querySelector('h1, h2, h3, h4, h5, h6');

    // Identify eyebrow text (short uppercase text without links or headings)
    if (!hasLink && !hasHeading && text.length < 50 && text === text.toUpperCase()) {
      const eyebrow = document.createElement('span');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = text;
      row.innerHTML = '';
      row.appendChild(eyebrow);
      row.classList.add('cta-eyebrow');
    }

    // Identify heading row
    if (hasHeading) {
      row.classList.add('cta-heading');
    }

    // Identify button row
    if (hasLink && !hasHeading) {
      row.classList.add('cta-button');
      hasLink.classList.add('button');
    }
  });
}
