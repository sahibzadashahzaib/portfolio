import { el } from '../utils/dom.js';
import { createButton } from './widgets/index.js';

/**
 * Footer Component
 * Provides secondary navigation, copyright, and quick Back-to-Top control.
 */
export function createFooter({ profile, navLinks }) {
  const year = new Date().getFullYear();

  return el(
    'footer',
    { className: 'footer' },
    el(
      'div',
      { className: 'container' },
      el(
        'div',
        { className: 'footer__inner' },
        el(
          'div',
          {},
          el('div', { className: 'navbar__brand', text: `${profile.name} — ${profile.role}` }),
          el('p', {
            style: 'font-size: 0.88rem; color: var(--text-muted); margin-top: 0.35rem;',
            text: 'Built with modular vanilla HTML, CSS, JavaScript, and HCI-first UX.',
          })
        ),
        el(
          'nav',
          { className: 'footer__links', 'aria-label': 'Footer navigation' },
          navLinks.map((item) =>
            el('a', { href: `#${item.id}`, text: item.label })
          )
        ),
        createButton({
          label: 'Back to Top',
          variant: 'secondary',
          size: 'sm',
          href: '#hero',
          iconName: 'arrowUp',
        })
      ),
      el(
        'div',
        { className: 'footer__bottom' },
        el('span', { text: `© ${year} ${profile.name}. All rights reserved.` }),
        el('span', { className: 'mono', text: profile.location })
      )
    )
  );
}
