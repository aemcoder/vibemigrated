export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('job-cards-row');
  }

  const cols = row ? row.querySelectorAll(':scope > div') : [];
  cols.forEach((col) => {
    col.classList.add('job-cards-card');

    // Style the image wrapper
    const picture = col.querySelector('picture');
    if (picture) {
      const imgWrapper = document.createElement('div');
      imgWrapper.classList.add('job-cards-image');
      picture.parentElement.insertBefore(imgWrapper, picture);
      imgWrapper.append(picture);
    }

    // Wrap text content below image
    const textElements = col.querySelectorAll(':scope > p');
    if (textElements.length > 0) {
      const textWrapper = document.createElement('div');
      textWrapper.classList.add('job-cards-content');
      textElements.forEach((p) => {
        // Identify the CTA link paragraph
        if (p.querySelector('a') && !p.querySelector('strong') && p.textContent.trim().length < 100) {
          p.classList.add('job-cards-cta');
        }
        textWrapper.append(p);
      });
      col.append(textWrapper);
    }
  });
}
