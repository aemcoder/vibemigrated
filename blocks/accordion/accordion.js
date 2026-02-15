export default function decorate(block) {
  const items = [...block.children];
  block.textContent = '';

  items.forEach((row) => {
    const cols = [...row.children];
    if (cols.length < 2) return;

    const title = cols[0].textContent.trim();
    const content = cols[1];

    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = title;
    details.append(summary);
    details.append(content);
    block.append(details);
  });
}
