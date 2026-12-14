import { el, icon } from '../../utils/dom.js';

/**
 * Reusable Button Widget
 * Supports <button> and <a> modes, variants (primary, secondary, ghost),
 * sizes (sm, md, lg), loading state, and leading/trailing icons.
 *
 * @param {Object} options
 * @param {string} options.label
 * @param {'primary'|'secondary'|'ghost'} [options.variant='primary']
 * @param {'sm'|'md'|'lg'} [options.size='md']
 * @param {string} [options.href]
 * @param {'button'|'submit'|'reset'} [options.type='button']
 * @param {string} [options.iconName]
 * @param {'left'|'right'} [options.iconPosition='right']
 * @param {boolean} [options.fullWidth=false]
 * @param {boolean} [options.loading=false]
 * @param {boolean} [options.disabled=false]
 * @param {string} [options.ariaLabel]
 * @param {string} [options.className]
 * @param {Function} [options.onClick]
 * @param {Record<string, string>} [options.attrs]
 * @returns {HTMLButtonElement | HTMLAnchorElement}
 */
export function createButton({
  label,
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  iconName,
  iconPosition = 'right',
  fullWidth = false,
  loading = false,
  disabled = false,
  ariaLabel,
  className = '',
  onClick,
  attrs = {},
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size !== 'md' ? `btn--${size}` : '',
    fullWidth ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconNode = loading
    ? el('span', { className: 'btn__spinner', 'aria-hidden': 'true' })
    : iconName
      ? icon(iconName)
      : null;

  const content = [];
  if (iconNode && iconPosition === 'left') content.push(iconNode);
  content.push(el('span', { text: label }));
  if (iconNode && iconPosition === 'right') content.push(iconNode);

  if (href) {
    const isExternal = href.startsWith('http');
    return el(
      'a',
      {
        href,
        className: classes,
        'aria-label': ariaLabel || label,
        target: isExternal ? '_blank' : null,
        rel: isExternal ? 'noopener noreferrer' : null,
        onClick,
        ...attrs,
      },
      ...content
    );
  }

  return el(
    'button',
    {
      type,
      className: classes,
      disabled: disabled || loading,
      'aria-label': ariaLabel || label,
      'aria-busy': loading ? 'true' : null,
      onClick,
      ...attrs,
    },
    ...content
  );
}
