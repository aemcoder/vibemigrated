export default function decorate(block) {
  // Get the single row with two columns: image and text
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];
  if (columns.length < 2) return;

  const [imageCol, textCol] = columns;

  // Add semantic classes
  imageCol.classList.add('video-hero-image');
  textCol.classList.add('video-hero-content');

  // Wrap CTA links in button wrapper if not already
  textCol.querySelectorAll('a').forEach((a) => {
    a.classList.add('button', 'secondary');
    const wrapper = a.closest('p');
    if (wrapper) {
      wrapper.classList.add('button-wrapper');
    }
  });
}
