export default function decorate(block) {
  // First row: legal links
  const rows = [...block.children];
  if (rows.length > 0) {
    const linksRow = rows[0];
    linksRow.classList.add('copyright-links');

    // Find all links and wrap in a list
    const links = linksRow.querySelectorAll('a');
    if (links.length > 0) {
      const ul = document.createElement('ul');
      ul.classList.add('copyright-links-list');
      links.forEach((link) => {
        const li = document.createElement('li');
        li.appendChild(link.cloneNode(true));
        ul.appendChild(li);
      });
      linksRow.innerHTML = '';
      linksRow.appendChild(ul);
    }
  }

  // Second row: copyright text
  if (rows.length > 1) {
    const copyrightRow = rows[1];
    copyrightRow.classList.add('copyright-text');
  }
}
