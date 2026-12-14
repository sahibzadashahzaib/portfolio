import { el, icon } from '../../utils/dom.js';

/**
 * Reusable SkillCard Widget
 * Displays AI engineering domain proficiency, description, and key stack tags.
 *
 * @param {Object} options
 * @param {Object} options.skill
 * @returns {HTMLElement}
 */
export function createSkillCard({ skill }) {
  const barFill = el('div', {
    className: 'skill-card__bar-fill',
    style: `width: ${skill.proficiency}%`,
  });

  return el(
    'article',
    { className: 'skill-card reveal' },
    el(
      'div',
      { className: 'skill-card__header' },
      el('div', { className: 'skill-card__icon' }, icon(skill.icon || 'cpu')),
      el('span', { className: 'skill-card__level', text: skill.level })
    ),
    el('h3', { className: 'skill-card__title', text: skill.title }),
    el('p', { className: 'skill-card__desc', text: skill.description }),
    el(
      'div',
      { className: 'skill-card__meter' },
      el(
        'div',
        { className: 'skill-card__meter-meta' },
        el('span', { text: 'Production Readiness' }),
        el('span', { text: `${skill.proficiency}%` })
      ),
      el(
        'div',
        {
          className: 'skill-card__bar',
          role: 'progressbar',
          'aria-valuenow': String(skill.proficiency),
          'aria-valuemin': '0',
          'aria-valuemax': '100',
          'aria-label': `${skill.title} proficiency ${skill.proficiency}%`,
        },
        barFill
      )
    ),
    el(
      'ul',
      { className: 'skill-card__tags', 'aria-label': `${skill.title} technologies` },
      skill.tags.map((tag) => el('li', { className: 'tag', text: tag }))
    )
  );
}
