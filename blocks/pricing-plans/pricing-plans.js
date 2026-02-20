export default function decorate(block) {
  // Process each pricing card row
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('pricing-card');

    const inner = card.firstElementChild;
    if (!inner) return;

    // Check for highlight class (most popular)
    if (inner.querySelector('.highlight') || card.classList.contains('highlight')
      || inner.textContent.toLowerCase().includes('most popular')) {
      // Walk up: the row div itself gets 'highlight'
    }

    // Find structural elements
    const headings = inner.querySelectorAll('h3, h4');
    const paragraphs = inner.querySelectorAll('p');
    const lists = inner.querySelectorAll('ul');
    const buttons = inner.querySelectorAll('.button-wrapper, a.button, button.button');

    // Mark eyebrow (first h4)
    headings.forEach((h) => {
      if (h.tagName === 'H4') {
        if (!h.classList.contains('features-heading')) {
          // First h4 = eyebrow, subsequent h4 = features heading
          const allH4 = [...inner.querySelectorAll('h4')];
          const idx = allH4.indexOf(h);
          if (idx === 0) {
            h.classList.add('card-eyebrow');
          } else {
            h.classList.add('features-heading');
          }
        }
      }
      if (h.tagName === 'H3') {
        h.classList.add('card-title');
      }
    });

    // Mark price paragraph
    paragraphs.forEach((p) => {
      const text = p.textContent.trim();
      if (text.startsWith('$') || text === 'Custom') {
        p.classList.add('card-price');
      } else if (!p.classList.contains('button-wrapper')) {
        p.classList.add('card-description');
      }
    });

    // Mark feature list
    lists.forEach((ul) => {
      ul.classList.add('feature-list');
    });

    // Wrap content sections for layout
    const cardHeader = document.createElement('div');
    cardHeader.classList.add('card-header');

    const cardBody = document.createElement('div');
    cardBody.classList.add('card-body');

    const cardFooter = document.createElement('div');
    cardFooter.classList.add('card-footer');

    // Move elements into sections
    let inBody = false;
    const children = [...inner.children];
    children.forEach((child) => {
      if (child.classList.contains('features-heading') || child.classList.contains('feature-list')) {
        inBody = true;
      }
      const isButton = child.classList.contains('button-container')
        || child.classList.contains('button-wrapper')
        || child.tagName === 'A'
        || child.tagName === 'BUTTON';
      if (isButton) {
        cardFooter.appendChild(child);
      } else if (inBody) {
        cardBody.appendChild(child);
      } else {
        cardHeader.appendChild(child);
      }
    });

    inner.innerHTML = '';
    if (cardHeader.children.length) inner.appendChild(cardHeader);
    if (cardBody.children.length) inner.appendChild(cardBody);
    if (cardFooter.children.length) inner.appendChild(cardFooter);
  });
}
