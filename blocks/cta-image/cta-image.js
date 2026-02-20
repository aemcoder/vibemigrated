export default function decorate(block) {
  // Find the image in the block
  const picture = block.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      img.setAttribute('loading', 'eager');
    }
  }

  // Find optional link for CTA action
  const link = block.querySelector('a');
  if (link && picture) {
    // Wrap the picture in the link for clickable CTA
    const linkClone = link.cloneNode(false);
    linkClone.textContent = '';
    linkClone.className = 'cta-image-link';
    linkClone.setAttribute('aria-label', link.textContent || 'Learn more');
    picture.parentElement.insertBefore(linkClone, picture);
    linkClone.appendChild(picture);
    link.closest('p')?.remove();
  }
}
