export default function decorate(block) {
  /* convert each card row to proper card structure */
  [...block.children].forEach((row) => {
    row.classList.add('product-card');

    // Get the columns
    const columns = [...row.children];

    // Process each column
    columns.forEach((col, index) => {
      if (index === 0) {
        // First column: image
        col.classList.add('product-card-image');
        const picture = col.querySelector('picture');
        if (picture) {
          // Wrap picture in link if there's an anchor
          const link = col.querySelector('a');
          if (link && picture) {
            link.textContent = '';
            link.appendChild(picture);
          }
        }
      } else if (index === 1) {
        // Second column: content (title, rating, price)
        col.classList.add('product-card-content');

        // Process title link
        const titleLink = col.querySelector('h4 a, h3 a, h2 a');
        if (titleLink) {
          titleLink.classList.add('product-card-title-link');
        }

        // Process rating - look for rating text like "5/5"
        const ratingPara = [...col.querySelectorAll('p')].find((p) => p.textContent.match(/\d\/\d/));
        if (ratingPara) {
          ratingPara.classList.add('product-card-rating');
          const ratingMatch = ratingPara.textContent.match(/(\d)\/(\d)/);
          if (ratingMatch) {
            const stars = parseInt(ratingMatch[1], 10);
            const maxStars = parseInt(ratingMatch[2], 10);
            let starsHtml = '';
            for (let i = 0; i < maxStars; i += 1) {
              starsHtml += i < stars ? '<span class="star filled">&#9733;</span>' : '<span class="star">&#9734;</span>';
            }
            ratingPara.innerHTML = `<span class="stars">${starsHtml}</span> <span class="rating-text">${ratingMatch[1]}/${ratingMatch[2]}</span>`;
          }
        }

        // Process price - look for Euro symbol
        const pricePara = [...col.querySelectorAll('p')].find((p) => p.textContent.includes('€'));
        if (pricePara) {
          pricePara.classList.add('product-card-price');
        }
      }
    });
  });
}
