export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`two-block-${cols.length}-cols`);

  // Process columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          // picture is only content in column
          picWrapper.classList.add('two-block-img-col');
        }
      }

      // Find and style CTA buttons (text links, not image links)
      const links = col.querySelectorAll('a');
      links.forEach((link) => {
        const hasImage = link.querySelector('picture, img');
        if (!hasImage) {
          link.classList.add('two-block-cta');
        }
      });

      // Style video thumbnails - links containing images with youtube/video hrefs
      const videoLinks = col.querySelectorAll('a[href*="youtube"], a[href*="video"], a[href*="vimeo"]');
      videoLinks.forEach((link) => {
        const hasImage = link.querySelector('picture, img');
        if (hasImage) {
          // Find the parent paragraph and add video-thumbnail class
          const parentP = link.closest('p');
          if (parentP) {
            parentP.classList.add('video-thumbnail');
          }
          link.classList.add('two-block-video-link');
        }
      });
    });
  });
}
