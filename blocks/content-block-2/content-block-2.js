export default function decorate(block) {
  // Get the single row containing the two image columns
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('content-block-2-row');
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('content-block-2-col');
    });
  }
}
