export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('approval-visual-text');
    cols[1].classList.add('approval-visual-media');
  }

  // Mark the attribution paragraph
  const em = block.querySelector('p em');
  if (em) {
    em.closest('p').classList.add('approval-visual-attribution');
  }
}
