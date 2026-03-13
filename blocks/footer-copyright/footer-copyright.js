/**
 * Footer Copyright Block
 * Renders a horizontal list of legal/copyright links.
 * Expected content: A single row with a list of links.
 */
export default function decorate(block) {
  // The block content from the document is a table-like div structure.
  // We need to extract the links and build a clean <ul> list.
  const links = [];

  // Collect all anchor tags from the block content
  block.querySelectorAll('a').forEach((a) => {
    links.push({
      href: a.getAttribute('href'),
      text: a.textContent.trim(),
    });
  });

  // Clear the block and rebuild with a clean ul structure
  block.textContent = '';

  if (links.length > 0) {
    const ul = document.createElement('ul');
    links.forEach(({ href, text }) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = href;
      a.textContent = text;
      li.appendChild(a);
      ul.appendChild(li);
    });
    block.appendChild(ul);
  }
}
