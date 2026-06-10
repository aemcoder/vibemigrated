export default function decorate(block) {
  const rows = [...block.children];
  block.innerHTML = '';

  // Row 0: h2 heading
  // Row 1: subtitle text
  // Rows 2+: brand name (one per row)

  const inner = document.createElement('div');
  inner.className = 'bl-inner';

  const h2 = document.createElement('h2');
  h2.textContent = rows[0]?.children[0]?.textContent.trim() || '';
  inner.append(h2);

  const subtitle = document.createElement('p');
  subtitle.className = 'bl-subtitle';
  subtitle.textContent = rows[1]?.children[0]?.textContent.trim() || '';
  inner.append(subtitle);

  const ul = document.createElement('ul');
  ul.className = 'brand-row';

  rows.slice(2).forEach((row) => {
    const li = document.createElement('li');
    li.textContent = row.children[0]?.textContent.trim() || '';
    ul.append(li);
  });

  inner.append(ul);
  block.append(inner);
}
