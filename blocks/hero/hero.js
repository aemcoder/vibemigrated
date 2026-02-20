export default function decorate(block) {
  // Find the image and move it to be a background
  const pic = block.querySelector('picture');
  if (pic) {
    const img = pic.querySelector('img');
    if (img) {
      const src = img.currentSrc || img.src;
      block.style.backgroundImage = `url('${src}')`;
    }
    // Remove the picture wrapper paragraph
    const picParent = pic.closest('p') || pic.parentElement;
    if (picParent && picParent.tagName === 'P') {
      picParent.remove();
    } else {
      pic.remove();
    }
  }

  // Wrap remaining content in a content container
  const row = block.querySelector(':scope > div');
  if (row) {
    const col = row.querySelector(':scope > div');
    if (col) {
      col.classList.add('hero-content');
    }
  }

  // Style the CTA button links
  const buttons = block.querySelectorAll('a');
  buttons.forEach((btn) => {
    btn.classList.add('hero-cta');
    // Wrap in a container if not already
    const parent = btn.closest('p');
    if (parent) {
      parent.classList.add('hero-cta-wrapper');
    }
  });
}
