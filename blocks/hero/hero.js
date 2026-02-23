export default function decorate(block) {
  // Get the single row (first child div)
  const row = block.children[0];
  if (!row) return;

  // Get the two columns: text content and image grid
  const cols = [...row.children];
  if (cols.length < 2) return;

  const textCol = cols[0];
  const imageCol = cols[1];

  // Add semantic classes
  textCol.classList.add('hero-content');
  imageCol.classList.add('hero-images');

  // Flatten image column: extract all pictures and place them directly in the grid
  const pictures = imageCol.querySelectorAll('picture');
  // Clear existing children (wrapper divs) and re-add pictures directly
  imageCol.innerHTML = '';
  pictures.forEach((pic, index) => {
    const wrapper = document.createElement('div');
    wrapper.classList.add('hero-image-item');
    wrapper.classList.add(`hero-image-${index + 1}`);
    wrapper.appendChild(pic);
    imageCol.appendChild(wrapper);
  });

  // Process buttons - find the paragraph containing buttons
  const buttonParagraphs = textCol.querySelectorAll('p');
  buttonParagraphs.forEach((p) => {
    const links = p.querySelectorAll('a');
    if (links.length > 0) {
      p.classList.add('hero-button-group');
      links.forEach((link) => {
        if (link.classList.contains('secondary')) {
          link.classList.add('hero-button-secondary');
        }
      });
    }
  });
}
