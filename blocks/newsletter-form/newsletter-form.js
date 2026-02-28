export default function decorate(block) {
  // The block contains a single row with heading, description, and CTA
  // Wrap content for structured layout
  const children = [...block.children];

  if (children.length > 0) {
    const row = children[0];
    const col = row.querySelector(':scope > div');
    if (col) {
      col.classList.add('newsletter-form-content');
    }
  }
}
