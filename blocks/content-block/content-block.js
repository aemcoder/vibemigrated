export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`columns-${cols.length}-cols`);

  cols.forEach((col) => {
    // Handle video embeds (links to YouTube)
    const link = col.querySelector('a[href*="youtube"]');
    if (link) {
      const url = new URL(link.href);
      let videoId = '';
      if (url.pathname.includes('/embed/')) {
        videoId = url.pathname.split('/embed/')[1];
      } else if (url.searchParams.has('v')) {
        videoId = url.searchParams.get('v');
      }
      if (videoId) {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${videoId}`;
        iframe.setAttribute('title', 'YouTube video');
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
        iframe.setAttribute('allowfullscreen', '');
        // Replace the paragraph/link with the iframe
        const wrapper = document.createElement('div');
        wrapper.className = 'video-wrapper';
        wrapper.append(iframe);
        link.closest('p')?.replaceWith(wrapper) || link.replaceWith(wrapper);
      }
    }

    // Wrap images in a figure container
    const pic = col.querySelector('picture');
    if (pic) {
      const figure = document.createElement('figure');
      figure.className = 'image-wrapper';
      pic.parentElement.replaceChild(figure, pic);
      figure.append(pic);
    }
  });
}
