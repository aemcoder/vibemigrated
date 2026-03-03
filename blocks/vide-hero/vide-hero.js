export default function decorate(block) {
  // Ensure proper two-column structure
  const row = block.firstElementChild;
  if (row) {
    const cols = [...row.children];
    cols.forEach((col, i) => {
      col.classList.add(i === 0 ? 'vide-hero-text' : 'vide-hero-media');
    });
  }
}
