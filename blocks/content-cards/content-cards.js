export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      // Identify column type based on content
      const hasImage = col.querySelector('picture') || col.querySelector('img');
      const hasText = col.querySelector('h1, h2, h3, h4, h5, h6, p');
      if (hasImage && !hasText) {
        col.classList.add('content-cards-image-col');
      } else if (hasText) {
        col.classList.add('content-cards-text-col');
      }
    });
  });
}
