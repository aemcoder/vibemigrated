export default function decorate(block) {
  // Get the single row with two columns (text + media)
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('workflow-demo-text');
    cols[1].classList.add('workflow-demo-media');
  }

  // Style the CTA button
  const link = block.querySelector('a');
  if (link) {
    link.classList.add('workflow-demo-cta');
  }
}
