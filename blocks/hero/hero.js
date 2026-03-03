export default function decorate(block) {
  const pic = block.querySelector('picture');
  if (pic) {
    const parent = pic.closest('div');
    if (parent) {
      const p = pic.parentElement;
      if (p && p.tagName === 'P') {
        parent.insertBefore(pic, p);
        if (!p.textContent.trim() && !p.querySelector('*')) {
          p.remove();
        }
      }
    }
  }
}
