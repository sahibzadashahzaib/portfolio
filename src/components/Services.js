import { el, icon } from '../utils/dom.js';
import { createButton, createSectionHeading } from './widgets/index.js';

/**
 * Services Component
 * Presents structured AI engineering engagements with direct inquiry pre-fill.
 */
export function createServices({ services, onSelectService }) {
  return el(
    'section',
    { id: 'services', className: 'section section--alt', 'aria-labelledby': 'services-heading' },
    el(
      'div',
      { className: 'container' },
      createSectionHeading({
        eyebrow: 'Services',
        title: 'How I help teams ship reliable AI.',
        subtitle:
          'Focused engineering engagements designed to take your AI roadmap from concept to measurable production impact.',
        headingId: 'services-heading',
      }),
      el(
        'div',
        { className: 'services__grid' },
        services.map((service) =>
          el(
            'article',
            { className: 'service-card reveal' },
            el('div', { className: 'service-card__icon' }, icon(service.icon)),
            el('h3', { className: 'service-card__title', text: service.title }),
            el('p', { className: 'service-card__desc', text: service.description }),
            el(
              'ul',
              { className: 'service-card__list' },
              service.deliverables.map((item) =>
                el('li', {}, icon('check'), el('span', { text: item }))
              )
            ),
            el(
              'div',
              { className: 'service-card__footer' },
              el('span', { className: 'service-card__meta', text: `Est. ${service.timeline}` }),
              createButton({
                label: 'Inquire',
                variant: 'secondary',
                size: 'sm',
                iconName: 'arrowRight',
                ariaLabel: `Inquire about ${service.title}`,
                onClick: () => onSelectService(service.topicValue),
              })
            )
          )
        )
      )
    )
  );
}
