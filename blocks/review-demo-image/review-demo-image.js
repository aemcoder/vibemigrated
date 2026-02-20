export default function decorate(block) {
  // Get the single row with two columns: text (left) and media (right)
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('review-demo-image-text');
    cols[1].classList.add('review-demo-image-media');
  }

  // Add glow overlay effect
  const glowOverlay = document.createElement('div');
  glowOverlay.classList.add('review-demo-image-glow');
  block.append(glowOverlay);
}
