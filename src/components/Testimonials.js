import { el } from '../utils/dom.js';
import { createSectionHeading } from './widgets/index.js';

/**
 * Testimonials Component
 * Social proof from engineering leaders and founders.
 */
export function createTestimonials({ testimonials }) {
  return el(
    'section',
    { id: 'testimonials', className: 'section', 'aria-labelledby': 'testimonials-heading' },
    el(
      'div',
      { className: 'container' },
      createSectionHeading({
        eyebrow: 'Endorsements',
        title: 'Trusted by engineering leaders.',
        subtitle:
          'Feedback from CTOs, platform leads, and product teams I have partnered with on production AI systems.',
        headingId: 'testimonials-heading',
      }),
      el(
        'div',
        { className: 'testimonials__grid' },
        testimonials.map((item) =>
          el(
            'figure',
            { className: 'testimonial-card reveal' },
            el(
              'div',
              {},
              el('span', { className: 'testimonial-card__quote-mark', 'aria-hidden': 'true', text: '“' }),
              el('blockquote', {
                className: 'testimonial-card__quote',
                style: 'margin: 0',
                text: item.quote,
              })
            ),
            el(
              'figcaption',
              { className: 'testimonial-card__author' },
              el('span', { className: 'testimonial-card__avatar', text: item.initials, 'aria-hidden': 'true' }),
              el(
                'div',
                {},
                el('div', { className: 'testimonial-card__name', text: item.name }),
                el('div', { className: 'testimonial-card__role', text: item.role })
              )
            )
          )
        )
      )
    )
  );
}
