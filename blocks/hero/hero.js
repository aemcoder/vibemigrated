export default function decorate(block) {
  // Get the first row/column content
  const content = block.querySelector(':scope > div > div');
  if (!content) return;

  // Find the image (first picture element) and use it as background
  const picture = content.querySelector('picture');
  if (picture) {
    // Move picture to be a direct child of block for background positioning
    const bgWrapper = document.createElement('div');
    bgWrapper.classList.add('hero-bg');
    bgWrapper.append(picture);
    block.prepend(bgWrapper);
  }

  // Wrap remaining content in a foreground container
  const foreground = document.createElement('div');
  foreground.classList.add('hero-foreground');

  const textContent = document.createElement('div');
  textContent.classList.add('hero-content');

  // Move all remaining children from content to textContent
  while (content.firstChild) {
    textContent.append(content.firstChild);
  }

  foreground.append(textContent);
  block.append(foreground);

  // Style CTA buttons
  const buttons = block.querySelectorAll('.hero-content a');
  buttons.forEach((btn) => {
    btn.classList.add('hero-cta');
  });
}
