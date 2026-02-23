export default function decorate(block) {
  // Each row contains a single image - unwrap for clean gallery grid
  const rows = [...block.children];
  rows.forEach((row) => {
    const cell = row.querySelector(':scope > div');
    if (cell) {
      const picture = cell.querySelector('picture');
      if (picture) {
        const img = picture.querySelector('img');
        if (img) {
          img.loading = 'lazy';
        }
      }
    }
  });
}
