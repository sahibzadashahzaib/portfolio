import { el, icon } from '../utils/dom.js';
import { createSectionHeading } from './widgets/index.js';

/**
 * About Component
 * Combines narrative bio with 3 core AI engineering principles.
 */
export function createAbout({ about }) {
  return el(
    'section',
    { id: 'about', className: 'section section--alt', 'aria-labelledby': 'about-heading' },
    el(
      'div',
      { className: 'container' },
      createSectionHeading({
        eyebrow: about.eyebrow,
        title: about.title,
        subtitle: about.subtitle,
        headingId: 'about-heading',
      }),
      el(
        'div',
        { className: 'about__grid' },
        el(
          'div',
          { className: 'about__narrative reveal' },
          about.paragraphs.map((paragraph) => el('p', { text: paragraph }))
        ),
        el(
          'div',
          { className: 'about__pillars' },
          about.pillars.map((pillar) =>
            el(
              'article',
              { className: 'pillar-card reveal' },
              el('div', { className: 'pillar-card__icon' }, icon(pillar.icon)),
              el(
                'div',
                {},
                el('h3', { className: 'pillar-card__title', text: pillar.title }),
                el('p', { className: 'pillar-card__desc', text: pillar.desc })
              )
            )
          )
        )
      )
    )
  );
}
