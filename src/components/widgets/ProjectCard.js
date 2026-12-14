import { el } from '../../utils/dom.js';
import { createButton } from './Button.js';

/**
 * Reusable ProjectCard Widget
 * Implements Gestalt Similarity & Closure with metric highlight, summary, stack tags,
 * and case-study modal trigger.
 *
 * @param {Object} options
 * @param {Object} options.project
 * @param {Function} options.onOpenDetails
 * @returns {HTMLElement}
 */
export function createProjectCard({ project, onOpenDetails }) {
  return el(
    'article',
    {
      className: 'project-card reveal is-visible',
      dataset: { category: project.category },
    },
    el(
      'div',
      { className: 'project-card__visual' },
      el('div', { className: 'project-card__visual-pattern', 'aria-hidden': 'true' }),
      el(
        'div',
        { className: 'project-card__top-row' },
        el('span', { className: 'project-card__category', text: project.category }),
        el('span', { className: 'project-card__year', text: project.year })
      ),
      el(
        'div',
        { className: 'project-card__metric-highlight' },
        el('span', { className: 'project-card__metric-dot', 'aria-hidden': 'true' }),
        el('span', { text: project.metric })
      )
    ),
    el(
      'div',
      { className: 'project-card__body' },
      el('h3', { className: 'project-card__title', text: project.title }),
      el('p', { className: 'project-card__summary', text: project.summary }),
      el(
        'ul',
        { className: 'project-card__tags', 'aria-label': 'Tech stack' },
        project.stack.map((tech) => el('li', { className: 'tag', text: tech }))
      ),
      el(
        'div',
        { className: 'project-card__actions' },
        createButton({
          label: 'Case Study',
          variant: 'primary',
          size: 'sm',
          iconName: 'eye',
          iconPosition: 'left',
          ariaLabel: `View case study for ${project.title}`,
          onClick: (event) => onOpenDetails(project, event.currentTarget),
        }),
        createButton({
          label: 'Code',
          variant: 'secondary',
          size: 'sm',
          href: project.repoUrl,
          iconName: 'github',
          iconPosition: 'left',
          ariaLabel: `View source repository for ${project.title}`,
        })
      )
    )
  );
}
