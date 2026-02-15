export default function decorate(block) {
  const a = block.querySelector('a');
  if (!a) return;

  const url = a.href;
  block.textContent = '';

  const wrapper = document.createElement('div');
  wrapper.className = 'embed-wrapper';

  const iframe = document.createElement('iframe');
  iframe.src = url;
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
  iframe.setAttribute('loading', 'lazy');
  iframe.setAttribute('title', a.title || 'Embedded video');

  wrapper.append(iframe);
  block.append(wrapper);
}
