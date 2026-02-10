import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  // Get all sections from fragment
  const sections = [...footer.querySelectorAll('.section')];

  // Create footer regions
  const topRegion = document.createElement('div');
  topRegion.className = 'footer-top';

  const bottomRegion = document.createElement('div');
  bottomRegion.className = 'footer-bottom';

  // Process sections - last section with logo/copyright goes to bottom
  sections.forEach((section, index) => {
    const wrapper = section.querySelector('.default-content-wrapper');
    if (!wrapper) return;

    const hasLogo = wrapper.querySelector('img');
    const hasCopyright = wrapper.textContent.includes('©');
    const hasH4 = wrapper.querySelector('h4');

    if ((hasLogo && hasCopyright) || hasH4) {
      // Bottom region - extract elements
      const img = wrapper.querySelector('img');
      if (img) {
        const logoDiv = document.createElement('div');
        logoDiv.className = 'footer-logo';
        logoDiv.appendChild(img.cloneNode(true));
        bottomRegion.appendChild(logoDiv);
      }

      const h4 = wrapper.querySelector('h4');
      if (h4) {
        bottomRegion.appendChild(h4.cloneNode(true));
      }

      const ul = wrapper.querySelector('ul');
      if (ul) {
        const clonedUl = ul.cloneNode(true);
        clonedUl.className = 'footer-utility';
        bottomRegion.appendChild(clonedUl);
      }

      const paragraphs = wrapper.querySelectorAll('p');
      paragraphs.forEach((p) => {
        if (p.textContent.includes('©')) {
          const clonedP = p.cloneNode(true);
          clonedP.className = 'footer-copyright';
          bottomRegion.appendChild(clonedP);
        }
      });
    } else {
      // Top region section
      const sectionDiv = document.createElement('div');
      sectionDiv.className = 'footer-section';

      // Check if this is social media section (has icons)
      const hasIcons = wrapper.querySelectorAll('.icon').length > 0;
      if (hasIcons) {
        sectionDiv.classList.add('footer-social');
      }

      // Copy heading
      const h3 = wrapper.querySelector('h3');
      if (h3) {
        sectionDiv.appendChild(h3.cloneNode(true));
      }

      // Copy paragraphs as descriptions
      const paragraphs = wrapper.querySelectorAll('p');
      paragraphs.forEach((p) => {
        const descDiv = document.createElement('div');
        descDiv.className = 'footer-description';
        descDiv.appendChild(p.cloneNode(true));
        sectionDiv.appendChild(descDiv);
      });

      // Copy hr
      const hr = wrapper.querySelector('hr');
      if (hr) {
        sectionDiv.appendChild(hr.cloneNode(true));
      }

      // Copy list
      const ul = wrapper.querySelector('ul');
      if (ul) {
        if (hasIcons) {
          // Social icons - wrap in icons container
          const iconsDiv = document.createElement('div');
          iconsDiv.className = 'footer-social-icons';
          const links = ul.querySelectorAll('a');
          links.forEach((link) => {
            iconsDiv.appendChild(link.cloneNode(true));
          });
          sectionDiv.appendChild(iconsDiv);
        } else {
          // Regular links
          const clonedUl = ul.cloneNode(true);
          clonedUl.className = 'footer-links';
          sectionDiv.appendChild(clonedUl);
        }
      }

      if (sectionDiv.children.length > 0) {
        topRegion.appendChild(sectionDiv);
      }
    }
  });

  // Clear and rebuild footer
  footer.textContent = '';
  if (topRegion.children.length > 0) {
    footer.appendChild(topRegion);
  }
  if (bottomRegion.children.length > 0) {
    footer.appendChild(bottomRegion);
  }

  block.append(footer);
}

