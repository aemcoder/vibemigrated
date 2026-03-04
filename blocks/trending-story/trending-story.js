export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 3) return;

  // Row 0 = hero story, Row 1..N-1 = featured article cards, last row = CTA
  const heroRow = rows[0];
  const cardRows = rows.slice(1, rows.length - 1);
  const ctaRow = rows[rows.length - 1];

  // Clear block
  block.innerHTML = '';

  // --- Build hero (left column) ---
  const heroSection = document.createElement('div');
  heroSection.classList.add('trending-story-hero');

  const heroImageCol = heroRow.children[0];
  const heroTextCol = heroRow.children[1];

  // Extract heading from hero text column
  const heroHeading = heroTextCol.querySelector('h2');
  if (heroHeading) {
    heroHeading.classList.add('trending-story-section-heading');
    heroSection.appendChild(heroHeading);
  }

  // Hero image
  const heroImageWrapper = document.createElement('div');
  heroImageWrapper.classList.add('trending-story-hero-image');
  const heroPicture = heroImageCol.querySelector('picture');
  if (heroPicture) heroImageWrapper.appendChild(heroPicture);
  heroSection.appendChild(heroImageWrapper);

  // Hero text content (title + category)
  const heroContent = document.createElement('div');
  heroContent.classList.add('trending-story-hero-content');
  [...heroTextCol.querySelectorAll('p')].forEach((p) => {
    if (p.querySelector('em')) {
      p.classList.add('trending-story-category');
    } else {
      p.classList.add('trending-story-title');
    }
    heroContent.appendChild(p);
  });
  heroSection.appendChild(heroContent);

  // --- Build featured articles (right column) ---
  const featuredSection = document.createElement('div');
  featuredSection.classList.add('trending-story-featured');

  // Cards container
  const cardsContainer = document.createElement('div');
  cardsContainer.classList.add('trending-story-cards');

  cardRows.forEach((row, index) => {
    const imgCol = row.children[0];
    const textCol = row.children[1];

    // Extract "Featured articles" heading from first card row
    if (index === 0) {
      const featuredHeading = textCol.querySelector('h2');
      if (featuredHeading) {
        featuredHeading.classList.add('trending-story-section-heading');
        featuredSection.appendChild(featuredHeading);
      }
    }

    const card = document.createElement('div');
    card.classList.add('trending-story-card');

    const cardImage = document.createElement('div');
    cardImage.classList.add('trending-story-card-image');
    const pic = imgCol.querySelector('picture');
    if (pic) cardImage.appendChild(pic);
    card.appendChild(cardImage);

    const cardContent = document.createElement('div');
    cardContent.classList.add('trending-story-card-content');
    [...textCol.querySelectorAll('p')].forEach((p) => {
      if (p.querySelector('em')) {
        p.classList.add('trending-story-category');
      } else {
        p.classList.add('trending-story-title');
      }
      cardContent.appendChild(p);
    });
    card.appendChild(cardContent);

    cardsContainer.appendChild(card);
  });

  featuredSection.appendChild(cardsContainer);

  // CTA button
  const ctaContainer = document.createElement('div');
  ctaContainer.classList.add('trending-story-cta');
  const ctaLink = ctaRow.querySelector('a');
  if (ctaLink) {
    ctaLink.classList.add('trending-story-cta-button');
    ctaContainer.appendChild(ctaLink);
  }
  featuredSection.appendChild(ctaContainer);

  // Assemble layout
  block.appendChild(heroSection);
  block.appendChild(featuredSection);
}
