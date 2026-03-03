export default function decorate(block) {
  // Each row in the block contains a single logo image
  // Flatten the structure for a clean logo grid
  const logos = [...block.children];
  logos.forEach((row) => {
    row.classList.add('client-logos-item');
    // Get the inner div (column)
    const col = row.querySelector(':scope > div');
    if (col) {
      const img = col.querySelector('img');
      if (img) {
        img.loading = 'lazy';
      }
    }
  });
}
