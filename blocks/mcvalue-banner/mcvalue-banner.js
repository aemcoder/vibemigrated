export default function decorate(block) {
  // Block has one row with two columns: [image] [content]
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('mcvalue-banner-image');
    cols[1].classList.add('mcvalue-banner-content');
  }
}
