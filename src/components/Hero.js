import { el } from '../utils/dom.js';
import { createButton } from './widgets/index.js';

/**
 * Hero Component
 * Establishes immediate identity, availability status, value proposition,
 * clear primary/secondary CTAs, and an AI Systems Pipeline overview panel.
 */
export function createHero({ profile, heroMetrics, heroPipeline }) {
  return el(
    'section',
    { id: 'hero', className: 'section hero', 'aria-labelledby': 'hero-heading' },
    el(
      'div',
      { className: 'container hero__grid' },
      el(
        'div',
        { className: 'hero__content' },
        el(
          'div',
          { className: 'hero__status', role: 'status' },
          el('span', { className: 'hero__status-dot', 'aria-hidden': 'true' }),
          el('span', { text: profile.availability })
        ),
        el(
          'h1',
          { id: 'hero-heading', className: 'hero__title' },
          'Hi, I’m ',
          el('span', { className: 'text-gradient', text: profile.name }),
          ' — ',
          el('span', { text: profile.role })
        ),
        el('p', { className: 'hero__subtitle', text: profile.tagline }),
        el(
          'div',
          { className: 'hero__actions' },
          createButton({
            label: 'Explore AI Projects',
            variant: 'primary',
            size: 'lg',
            href: '#projects',
            iconName: 'arrowRight',
          }),
          createButton({
            label: 'Book a Consultation',
            variant: 'secondary',
            size: 'lg',
            href: '#contact',
            iconName: 'mail',
            iconPosition: 'left',
          })
        ),
        el(
          'dl',
          { className: 'hero__metrics' },
          heroMetrics.map((m) =>
            el(
              'div',
              {},
              el('dt', { className: 'hero__metric-label', text: m.label }),
              el('dd', { className: 'hero__metric-value', style: 'margin:0', text: m.value })
            )
          )
        )
      ),
      el(
        'aside',
        { className: 'hero-panel', 'aria-label': 'Production AI System Architecture Overview' },
        el(
          'div',
          { className: 'hero-panel__header' },
          el('div', { className: 'hero-panel__dots', 'aria-hidden': 'true' }, el('span'), el('span'), el('span')),
          el('span', { className: 'hero-panel__badge', text: 'ai_pipeline.prod.yaml' })
        ),
        el(
          'ol',
          { className: 'pipeline' },
          heroPipeline.map((item) =>
            el(
              'li',
              { className: 'pipeline__step' },
              el(
                'div',
                { className: 'pipeline__step-left' },
                el('span', { className: 'pipeline__num', text: item.step }),
                el(
                  'div',
                  {},
                  el('div', { className: 'pipeline__title', text: item.title }),
                  el('div', { className: 'pipeline__sub', text: item.sub })
                )
              ),
              el('span', { className: 'pipeline__status', text: item.status })
            )
          )
        ),
        el(
          'div',
          { className: 'hero-panel__footer' },
          ['PyTorch', 'LangGraph', 'vLLM', 'Qdrant', 'FastAPI'].map((tech) =>
            el('span', { className: 'tag', text: tech })
          )
        )
      )
    )
  );
}
