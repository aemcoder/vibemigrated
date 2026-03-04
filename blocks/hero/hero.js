export default function decorate(block) {
  // EDS structure: .hero > div (row) > div (col) > [picture, h1, p, p.button-wrapper]
  const row = block.querySelector(':scope > div');
  const col = row?.querySelector(':scope > div');
  if (!col) return;

  // Find the picture element (may be inside a <p> wrapper)
  const picture = col.querySelector('picture');
  if (picture) {
    // Remove the <p> wrapper if picture is inside one
    const picParent = picture.parentElement;
    if (picParent && picParent.tagName === 'P') {
      picParent.remove();
    } else {
      picture.remove();
    }

    // Create background container and prepend to block (outside row)
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('hero-bg');
    bgContainer.append(picture);
    block.prepend(bgContainer);
  }

  // Add classes to content elements
  row.classList.add('hero-content-wrapper');
  col.classList.add('hero-content');
}
