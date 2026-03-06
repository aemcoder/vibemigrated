export default function decorate(block) {
  /* convert each row into a grid card */
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('image-grid-item');
    // Unwrap nested divs: each row has a single column with <picture><img>
    const pic = card.querySelector('picture');
    if (pic) {
      // Move picture directly into the card for flat DOM
      card.replaceChildren(pic);
    }
  });
}
