export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    const cols = [...row.children];
    // col 0: icon span, col 1: title, col 2: subtitle, col 3: link URL
    const iconEl = cols[0]?.querySelector('.icon');
    const title = cols[1]?.textContent.trim() || '';
    const subtitle = cols[2]?.textContent.trim() || '';
    const linkEl = cols[3]?.querySelector('a') || cols[0]?.querySelector('a');
    const href = linkEl?.href || '#';

    const a = document.createElement('a');
    a.href = href;

    const iconDiv = document.createElement('span');
    iconDiv.className = 'qa-icon';
    if (iconEl) {
      iconDiv.append(iconEl);
    }
    a.append(iconDiv);

    const textDiv = document.createElement('span');
    textDiv.className = 'qa-text';
    const titleSpan = document.createElement('span');
    titleSpan.className = 'qa-title';
    titleSpan.textContent = title;
    const subtitleSpan = document.createElement('span');
    subtitleSpan.className = 'qa-subtitle';
    subtitleSpan.textContent = subtitle;
    textDiv.append(titleSpan, subtitleSpan);
    a.append(textDiv);

    li.append(a);
    ul.append(li);
  });

  block.replaceChildren(ul);
}
