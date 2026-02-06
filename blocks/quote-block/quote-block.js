/**
 * Quote Block - Featured Stories Component
 * Displays a main featured story alongside smaller article cards
 */

export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the featured story (left column)
  const featuredRow = rows[0];
  featuredRow.classList.add('featured-story');

  // Process featured story - mark category link
  const featuredContent = featuredRow.querySelector('div');
  if (featuredContent) {
    const paragraphs = featuredContent.querySelectorAll('p');
    if (paragraphs.length >= 2) {
      paragraphs[paragraphs.length - 1].classList.add('category');
    }
  }

  // Second row contains the featured articles section (right column)
  const articlesRow = rows[1];
  articlesRow.classList.add('articles-section');

  const articlesContent = articlesRow.querySelector('div');
  if (!articlesContent) return;

  // Get all children and organize into article cards
  const children = [...articlesContent.children];
  const h2 = articlesContent.querySelector('h2');

  // Create a container for article cards
  const cardsContainer = document.createElement('div');
  cardsContainer.className = 'article-cards';

  let currentCard = null;
  let currentCardContent = null;
  let ctaLink = null;
  let cardParagraphCount = 0;

  children.forEach((child) => {
    if (child.tagName === 'H2') {
      // Keep heading in place
      return;
    }

    if (child.tagName === 'PICTURE') {
      // Start a new card
      if (currentCard) {
        if (currentCardContent) {
          currentCard.appendChild(currentCardContent);
        }
        cardsContainer.appendChild(currentCard);
      }
      currentCard = document.createElement('div');
      currentCard.className = 'article-card';
      currentCard.appendChild(child);
      currentCardContent = document.createElement('div');
      currentCardContent.className = 'card-content';
      cardParagraphCount = 0;
    } else if (child.tagName === 'P' && currentCard) {
      const linkText = child.textContent.toLowerCase();
      // Check if it's the CTA link
      if (linkText.includes('keep up') || linkText.includes('latest news')) {
        // Finalize current card before handling CTA
        if (currentCardContent) {
          currentCard.appendChild(currentCardContent);
        }
        cardsContainer.appendChild(currentCard);
        currentCard = null;
        currentCardContent = null;
        ctaLink = child;
        ctaLink.classList.add('cta');
      } else {
        cardParagraphCount += 1;
        // Second paragraph in a card is the category
        if (cardParagraphCount === 2) {
          child.classList.add('category');
        }
        currentCardContent.appendChild(child);
      }
    } else if (child.tagName === 'P') {
      // Check if it's the CTA
      const linkText = child.textContent.toLowerCase();
      if (linkText.includes('keep up') || linkText.includes('latest news')) {
        ctaLink = child;
        ctaLink.classList.add('cta');
      }
    }
  });

  // Append the last card
  if (currentCard) {
    if (currentCardContent) {
      currentCard.appendChild(currentCardContent);
    }
    cardsContainer.appendChild(currentCard);
  }

  // Clear the articles content and rebuild
  articlesContent.innerHTML = '';
  if (h2) articlesContent.appendChild(h2);
  articlesContent.appendChild(cardsContainer);
  if (ctaLink) articlesContent.appendChild(ctaLink);
}
