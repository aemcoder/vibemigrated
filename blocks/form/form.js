export default function decorate(block) {
  // The form block is a dark CTA section with heading, description, and button
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('form-row');
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('form-col');
    });
  });
}
