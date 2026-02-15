export default function decorate(block) {
  const rows = [...block.children];
  block.textContent = '';
  block.classList.add('people-grid');

  rows.forEach((row) => {
    const cols = [...row.children];
    if (cols.length < 2) return;

    const name = cols[0].textContent.trim();
    const title = cols[1].textContent.trim();
    const bioCol = cols[2];

    const card = document.createElement('div');
    card.className = 'people-card';

    const header = document.createElement('div');
    header.className = 'people-card-header';

    const nameEl = document.createElement('h3');
    nameEl.textContent = name;
    header.append(nameEl);

    const titleEl = document.createElement('p');
    titleEl.className = 'people-card-title';
    titleEl.textContent = title;
    header.append(titleEl);

    card.append(header);

    if (bioCol) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Read biography';
      details.append(summary);

      const bioContent = document.createElement('div');
      bioContent.className = 'people-bio';
      // Move authored child nodes rather than using innerHTML
      while (bioCol.firstChild) {
        bioContent.append(bioCol.firstChild);
      }
      details.append(bioContent);

      card.append(details);
    }

    block.append(card);
  });
}
