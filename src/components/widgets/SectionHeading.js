import { el } from '../../utils/dom.js';

/**
 * Reusable SectionHeading Widget
 * Enforces consistent visual hierarchy and Gestalt alignment across all sections.
 *
 * @param {Object} options
 * @param {string} options.eyebrow
 * @param {string} options.title
 * @param {string} [options.subtitle]
 * @param {'left'|'center'} [options.align='left']
 * @param {string} [options.headingId]
 * @returns {HTMLElement}
 */
export function createSectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  headingId,
}) {
  const classes = [
    'section-heading',
    align === 'center' ? 'section-heading--center' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return el(
    'header',
    { className: `${classes} reveal` },
    eyebrow ? el('span', { className: 'section-heading__eyebrow', text: eyebrow }) : null,
    el('h2', {
      id: headingId || null,
      className: 'section-heading__title',
      text: title,
    }),
    subtitle
      ? el('p', { className: 'section-heading__subtitle', text: subtitle })
      : null
  );
}
