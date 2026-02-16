import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * Decorates icons in the footer
 * @param {Element} element The element to search for icons
 */
function decorateIcons(element) {
  element.querySelectorAll('span.icon').forEach((icon) => {
    const iconName = Array.from(icon.classList)
      .find((cls) => cls.startsWith('icon-'))
      ?.substring(5);
    if (iconName) {
      const img = document.createElement('img');
      img.src = `/icons/${iconName}.svg`;
      img.alt = iconName;
      img.loading = 'lazy';
      icon.appendChild(img);
    }
  });
}

/**
 * Decorates the footer structure for AstraZeneca-style layout
 * @param {Element} footer The footer element
 */
function decorateFooterStructure(footer) {
  // Fragment gets wrapped: .section > .default-content-wrapper > div (main wrapper) > div (regions)
  const wrapper = footer.querySelector('.default-content-wrapper');
  if (!wrapper) return;

  // The main wrapper div contains the two regions
  const mainWrapper = wrapper.querySelector(':scope > div');
  if (!mainWrapper) return;

  // Get the two region divs (top and bottom)
  const regions = mainWrapper.querySelectorAll(':scope > div');

  regions.forEach((region, regionIndex) => {
    const columns = region.querySelectorAll(':scope > div');

    if (regionIndex === 0 && columns.length >= 3) {
      // Top region with 3 columns
      region.classList.add('footer-top');

      // Column 1: Info section (AstraZeneca Websites)
      columns[0].classList.add('footer-info');
      const colophon = columns[0].querySelector('div');
      if (colophon) colophon.classList.add('footer-colophon');

      // Column 2: Links wrapper with two link columns
      columns[1].classList.add('footer-links-wrapper');
      columns[1].querySelectorAll(':scope > div').forEach((linkCol) => {
        linkCol.classList.add('footer-links-column');
      });

      // Column 3: Social media
      columns[2].classList.add('footer-social');
      const socialList = columns[2].querySelector('ul');
      if (socialList) socialList.classList.add('footer-social-links');
    } else if (regionIndex === 1 && columns.length >= 3) {
      // Bottom region
      region.classList.add('footer-bottom');

      // Column 1: Logo
      columns[0].classList.add('footer-logo');

      // Column 2: Utility links
      const utilityList = columns[1].querySelector('ul');
      if (utilityList) utilityList.classList.add('footer-utility');

      // Column 3: Copyright
      columns[2].classList.add('footer-copyright');
    }
  });

  // Decorate icons
  decorateIcons(footer);
}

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

  // Apply AstraZeneca-style footer structure
  decorateFooterStructure(footer);

  block.append(footer);
}
