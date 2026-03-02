export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card) => {
    card.classList.add('cards-grid-card');

    const [imageCol, contentCol] = [...card.children];

    if (imageCol) {
      imageCol.classList.add('card-image');
    }

    if (contentCol) {
      contentCol.classList.add('card-content');
    }

    // Identify stat card — has an h2 that is purely numeric
    const h2 = contentCol?.querySelector('h2');
    if (h2 && /^\d+$/.test(h2.textContent.trim())) {
      card.classList.add('card-stat');
    }

    // Identify quote card — has <em> for citation and multiple paragraphs
    const em = contentCol?.querySelector('em');
    if (em && contentCol?.querySelectorAll('p').length >= 3) {
      card.classList.add('card-quote');
    }

    // Titled cards — have a non-numeric h2
    if (h2 && !/^\d+$/.test(h2.textContent.trim())) {
      card.classList.add('card-titled');
    }

    // Link overlay cards — no h2, just link(s) in content
    if (!h2 && contentCol?.querySelector('a') && !em) {
      card.classList.add('card-link-overlay');
    }

    // Wrap CTA links in quote card with a span for arrow
    if (card.classList.contains('card-quote')) {
      const links = contentCol?.querySelectorAll('a');
      links?.forEach((link) => {
        link.classList.add('cta-button');
      });
    }
  });
}
