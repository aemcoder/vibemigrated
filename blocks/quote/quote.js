export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    // Auto-detect which column contains the image
    const imageIdx = cols.findIndex((col) => col.querySelector('picture'));
    const contentIdx = imageIdx === 0 ? 1 : 0;
    cols[imageIdx >= 0 ? imageIdx : 0].classList.add('quote-image');
    cols[contentIdx].classList.add('quote-content');
  }

  // Style blockquote
  const blockquote = block.querySelector('blockquote');
  if (blockquote) {
    blockquote.classList.add('quote-text');
  }

  // Style the citation
  const cite = block.querySelector('em');
  if (cite) {
    const citeP = cite.closest('p');
    if (citeP) citeP.classList.add('quote-cite');
  }

  // Style CTA link
  const links = block.querySelectorAll('a');
  links.forEach((link) => {
    if (!link.closest('blockquote')) {
      link.classList.add('button', 'primary');
    }
  });
}
