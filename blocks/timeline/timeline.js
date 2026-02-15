export default function decorate(block) {
  const items = [...block.children];
  const list = document.createElement('div');
  list.className = 'timeline-list';

  items.forEach((row) => {
    const entry = document.createElement('div');
    entry.className = 'timeline-entry';

    const cols = [...row.children];
    const yearEl = document.createElement('div');
    yearEl.className = 'timeline-year';
    yearEl.textContent = cols[0]?.textContent.trim() || '';

    const bodyEl = document.createElement('div');
    bodyEl.className = 'timeline-body';
    if (cols[1]) {
      while (cols[1].firstChild) bodyEl.append(cols[1].firstChild);
    }

    entry.append(yearEl, bodyEl);
    list.append(entry);
  });

  block.replaceChildren(list);
}
