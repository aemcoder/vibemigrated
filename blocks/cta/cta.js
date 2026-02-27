export default function decorate(block) {
  // Find all paragraphs in the block
  const paragraphs = block.querySelectorAll('p');

  paragraphs.forEach((p) => {
    const text = p.textContent.trim().toUpperCase();
    // Identify the label/eyebrow (short uppercase text like "PROMOTION")
    if (text === 'PROMOTION' || (text.length < 30 && !p.querySelector('a'))) {
      p.classList.add('cta-label');
    }

    // Identify the CTA button link
    const link = p.querySelector('a');
    if (link) {
      p.classList.add('cta-action');
      link.classList.add('cta-button');
      // Add chevron icon
      const chevron = document.createElement('span');
      chevron.classList.add('cta-chevron');
      chevron.textContent = '\u203A';
      link.append(chevron);
    }
  });

  // Add class to the heading
  const heading = block.querySelector('h2');
  if (heading) {
    heading.classList.add('cta-heading');
  }
}
