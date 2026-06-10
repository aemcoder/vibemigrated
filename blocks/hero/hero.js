export default function decorate(block) {
  const rows = [...block.children];
  block.textContent = '';

  // Row 0: background image
  const bgDiv = document.createElement('div');
  bgDiv.className = 'hero-bg';
  const bgRow = rows[0];
  if (bgRow) {
    const pic = bgRow.querySelector('picture');
    if (pic) bgDiv.append(pic);
  }
  block.append(bgDiv);

  // Body container
  const body = document.createElement('div');
  body.className = 'hero-body';

  // Row 1: optional promo ribbon  (tag | description text)
  if (rows[1]) {
    const cols = [...rows[1].children];
    if (cols.length >= 2) {
      const ribbon = document.createElement('div');
      ribbon.className = 'hero-ribbon';
      const tag = document.createElement('span');
      tag.className = 'ribbon-tag';
      tag.textContent = cols[0].textContent.trim();
      const rbody = document.createElement('span');
      rbody.className = 'ribbon-body';
      rbody.innerHTML = cols[1].innerHTML;
      ribbon.append(tag, rbody);
      body.append(ribbon);
    }
  }

  // Row 2: heading (h1)
  if (rows[2]) {
    const h1 = rows[2].querySelector('h1') || rows[2].querySelector('h2');
    if (h1) {
      h1.tagName !== 'H1' && h1.replaceWith(Object.assign(document.createElement('h1'), { innerHTML: h1.innerHTML }));
      body.append(rows[2].querySelector('h1') || h1);
    } else {
      const heading = document.createElement('h1');
      heading.innerHTML = rows[2].textContent.trim();
      body.append(heading);
    }
  }

  // Row 3: lead paragraph
  if (rows[3]) {
    const p = document.createElement('p');
    p.innerHTML = rows[3].textContent.trim();
    body.append(p);
  }

  // Row 4+: CTA buttons (each row is a link)
  for (let i = 4; i < rows.length; i += 1) {
    const links = rows[i].querySelectorAll('a');
    if (links.length > 0) {
      links.forEach((a) => {
        if (!a.classList.contains('button')) a.classList.add('button');
        body.append(a.closest('.button-container') || a);
      });
    } else if (rows[i].textContent.trim()) {
      const p = document.createElement('p');
      p.innerHTML = rows[i].innerHTML;
      body.append(p);
    }
  }

  block.append(body);
}
