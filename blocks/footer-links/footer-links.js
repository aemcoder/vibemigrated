export default function decorate(block) {
  // Add semantic classes to the columns for styling
  const row = block.children[0];
  if (row) {
    const columns = [...row.children];
    columns.forEach((col, index) => {
      col.classList.add('footer-links-col');
      if (index === 0) col.classList.add('footer-links-col-info');
      if (index === columns.length - 1) col.classList.add('footer-links-col-social');
    });
  }
}
