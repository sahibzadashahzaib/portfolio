import { el } from '../utils/dom.js';
import { createSectionHeading } from './widgets/index.js';

/**
 * Experience Component
 * Vertical Experience Timeline leveraging Gestalt Continuity and Proximity.
 */
export function createExperience({ experience }) {
  return el(
    'section',
    { id: 'experience', className: 'section', 'aria-labelledby': 'experience-heading' },
    el(
      'div',
      { className: 'container' },
      createSectionHeading({
        eyebrow: 'Career Timeline',
        title: 'Experience building & scaling AI products.',
        subtitle:
          'A track record of shipping dependable models, retrieval platforms, and engineering practices across startups and growth teams.',
        headingId: 'experience-heading',
      }),
      el(
        'ol',
        { className: 'timeline' },
        experience.map((item) =>
          el(
            'li',
            { className: 'timeline__item reveal' },
            el('span', { className: 'timeline__node', 'aria-hidden': 'true' }),
            el(
              'div',
              { className: 'timeline__header' },
              el(
                'div',
                {},
                el('h3', { className: 'timeline__role', text: item.role }),
                el('span', { className: 'timeline__company', text: item.company })
              ),
              el('span', { className: 'timeline__period', text: item.period })
            ),
            el('p', { className: 'timeline__summary', text: item.summary }),
            el(
              'ul',
              { className: 'timeline__bullets' },
              item.bullets.map((bullet) => el('li', { text: bullet }))
            ),
            el(
              'ul',
              { className: 'timeline__tags', 'aria-label': 'Technologies used' },
              item.stack.map((tech) => el('li', { className: 'tag', text: tech }))
            )
          )
        )
      )
    )
  );
}
