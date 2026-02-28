export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    row.classList.add('profile-card-row');

    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('profile-card-image');
      cols[1].classList.add('profile-card-content');

      // Structure the text content: name, subtitle, quote
      const content = cols[1];
      const h2 = content.querySelector('h2');
      const paragraphs = content.querySelectorAll('p');

      if (h2) h2.classList.add('profile-card-name');
      if (paragraphs.length >= 1) paragraphs[0].classList.add('profile-card-subtitle');
      if (paragraphs.length >= 2) paragraphs[1].classList.add('profile-card-quote');
    }
  });
}
