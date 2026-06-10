export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    const cols = [...row.children];
    const a = document.createElement('a');
    a.href = '#';

    // First col: icon image
    const iconWrap = document.createElement('span');
    iconWrap.className = 'qa-icon';
    const pic = cols[0] && cols[0].querySelector('picture');
    if (pic) {
      const img = pic.querySelector('img');
      if (img) iconWrap.append(img);
    } else if (cols[0]) {
      const icon = cols[0].querySelector('.icon');
      if (icon) iconWrap.append(icon);
    }
    a.append(iconWrap);

    // Second col: title + description
    if (cols[1]) {
      const textWrap = document.createElement('span');
      textWrap.className = 'qa-text';
      const strong = document.createElement('strong');
      const desc = document.createElement('span');
      const lines = cols[1].textContent.trim().split('\n').map((l) => l.trim()).filter(Boolean);
      strong.textContent = lines[0] || '';
      desc.textContent = lines[1] || '';
      if (lines.length === 1) {
        // check for <strong> and rest
        const s = cols[1].querySelector('strong, b');
        if (s) {
          strong.textContent = s.textContent;
          desc.textContent = cols[1].textContent.replace(s.textContent, '').trim();
        }
      }
      textWrap.append(strong, desc);
      a.append(textWrap);
    }

    // Third col (optional): link URL
    if (cols[2]) {
      const link = cols[2].querySelector('a');
      if (link) a.href = link.href;
      else if (cols[2].textContent.trim()) a.href = cols[2].textContent.trim();
    }

    li.append(a);
    ul.append(li);
  });

  block.textContent = '';
  block.append(ul);
}
