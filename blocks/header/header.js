import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the header, mainly the nav
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  // load nav as fragment
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);

  // decorate nav DOM
  block.textContent = '';
  const nav = document.createElement('nav');
  nav.id = 'nav';
  while (fragment.firstElementChild) nav.append(fragment.firstElementChild);

  // Expected fragment sections: 0=brand, 1=utility links, 2=primary nav links, 3=phone
  const sections = [...nav.children];
  sections.forEach((s, i) => {
    const names = ['brand', 'utility', 'primary', 'phone'];
    if (names[i]) s.classList.add(`nav-${names[i]}-src`);
  });

  // Build Wheeler branded header structure
  const wrapper = document.createElement('div');
  wrapper.className = 'nav-wrapper';

  // ── Utility bar ──
  const utility = document.createElement('div');
  utility.className = 'nav-utility';
  const utilInner = document.createElement('div');
  utilInner.className = 'utility-inner';

  const utilSrc = nav.querySelector('.nav-utility-src');
  if (utilSrc) {
    const links = [...utilSrc.querySelectorAll('a')];
    const uLeft = document.createElement('div');
    uLeft.className = 'u-left';
    const uRight = document.createElement('div');
    uRight.className = 'u-right';
    const half = Math.ceil(links.length / 2);
    links.forEach((a, idx) => {
      a.removeAttribute('class');
      (idx < half ? uLeft : uRight).append(a);
    });
    utilInner.append(uLeft, uRight);
  }
  utility.append(utilInner);
  wrapper.append(utility);

  // ── Masthead ──
  const masthead = document.createElement('div');
  masthead.style.cssText = 'border-bottom: 1px solid var(--line);';

  const mastheadNav = document.createElement('nav');
  mastheadNav.id = 'mastheadNav';

  // Brand
  const brandSrc = nav.querySelector('.nav-brand-src');
  const brand = document.createElement('div');
  brand.className = 'nav-brand';
  if (brandSrc) {
    const brandText = brandSrc.textContent.trim();
    const mark = document.createElement('span');
    mark.className = 'mark';
    mark.textContent = 'Wheeler';
    const cat = document.createElement('span');
    cat.className = 'cat-badge';
    cat.textContent = 'CAT';
    if (brandText) {
      const parts = brandText.split(/(?=CAT)/i);
      mark.textContent = (parts[0] || 'Wheeler').trim();
      cat.textContent = (parts[1] || 'CAT').trim();
    }
    brand.append(mark, cat);
  }
  mastheadNav.append(brand);

  // Search
  const search = document.createElement('div');
  search.className = 'nav-search';
  search.innerHTML = '<input type="text" placeholder="What can we help you find?" aria-label="Search" />';
  mastheadNav.append(search);

  // Phone
  const phoneSrc = nav.querySelector('.nav-phone-src');
  const phone = document.createElement('div');
  phone.className = 'nav-phone';
  if (phoneSrc) {
    const txt = phoneSrc.textContent.trim();
    const parts = txt.split('\n').map((l) => l.trim()).filter(Boolean);
    phone.innerHTML = `<span class="phone-label">${parts[0] || 'Call us today'}</span><span class="phone-number">${parts[1] || ''}</span>`;
  } else {
    phone.innerHTML = '<span class="phone-label">Call us today</span><span class="phone-number">801-436-3672</span>';
  }
  mastheadNav.append(phone);

  // Hamburger (mobile)
  const hamburger = document.createElement('div');
  hamburger.className = 'nav-hamburger';
  hamburger.innerHTML = '<button type="button" aria-label="Open menu"><span class="nav-hamburger-icon"></span></button>';
  mastheadNav.append(hamburger);

  masthead.append(mastheadNav);
  wrapper.append(masthead);

  // ── Primary nav (black bar) ──
  const primarySrc = nav.querySelector('.nav-primary-src');
  const primaryNav = document.createElement('div');
  primaryNav.className = 'nav-primary';
  if (primarySrc) {
    const ul = document.createElement('ul');
    const links = primarySrc.querySelectorAll('a');
    links.forEach((a) => {
      const li = document.createElement('li');
      a.removeAttribute('class');
      li.append(a);
      ul.append(li);
    });
    // Mark first 2 as strong (yellow)
    const firstTwo = ul.querySelectorAll('li a');
    if (firstTwo[0]) firstTwo[0].classList.add('strong');
    if (firstTwo[1]) firstTwo[1].classList.add('strong');
    primaryNav.append(ul);
  }
  wrapper.append(primaryNav);

  // Scroll shadow
  window.addEventListener('scroll', () => {
    wrapper.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  block.append(wrapper);
}
