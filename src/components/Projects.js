import { el, icon } from '../utils/dom.js';
import { createButton, createProjectCard, createSectionHeading } from './widgets/index.js';

/**
 * Projects Component
 * Features interactive category filtering with live result count (Nielsen H1),
 * reusable ProjectCard widgets, and an accessible Case Study Modal (Nielsen H3 & H10).
 */
export function createProjects({ categories, projects }) {
  let activeCategory = 'All';
  let lastTriggerEl = null;

  const grid = el('div', { className: 'projects__grid' });
  const countLabel = el('span', {
    className: 'projects__count',
    'aria-live': 'polite',
    role: 'status',
  });

  const filterButtons = categories.map((category) =>
    el('button', {
      type: 'button',
      className: `filter-btn ${category === activeCategory ? 'is-active' : ''}`,
      'aria-pressed': String(category === activeCategory),
      text: category,
      onClick: () => {
        activeCategory = category;
        updateFilterButtons();
        renderProjects();
      },
    })
  );

  function updateFilterButtons() {
    filterButtons.forEach((btn) => {
      const isActive = btn.textContent === activeCategory;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function renderProjects() {
    const filtered =
      activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    countLabel.textContent = `Showing ${filtered.length} of ${projects.length} projects`;
    grid.replaceChildren();

    if (filtered.length === 0) {
      grid.appendChild(
        el(
          'div',
          { className: 'projects__empty' },
          el('p', {
            text: `No projects matched "${activeCategory}".`,
            style: 'margin-bottom: 1rem;',
          }),
          createButton({
            label: 'Show All Projects',
            variant: 'secondary',
            onClick: () => {
              activeCategory = 'All';
              updateFilterButtons();
              renderProjects();
            },
          })
        )
      );
      return;
    }

    filtered.forEach((project) => {
      grid.appendChild(
        createProjectCard({
          project,
          onOpenDetails: openProjectModal,
        })
      );
    });
  }

  let activeKeyHandler = null;

  function closeModal() {
    if (activeKeyHandler) {
      document.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
    const modalRoot = document.getElementById('modal-root');
    if (!modalRoot) return;
    modalRoot.replaceChildren();
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function openProjectModal(project, triggerEl) {
    const modalRoot = document.getElementById('modal-root');
    if (!modalRoot) return;

    lastTriggerEl = triggerEl || document.activeElement;

    const closeBtn = el(
      'button',
      {
        type: 'button',
        className: 'modal__close',
        'aria-label': 'Close case study modal',
        onClick: closeModal,
      },
      icon('close')
    );

    const backdrop = el(
      'div',
      {
        className: 'modal-backdrop',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'project-modal-title',
        onClick: (event) => {
          if (event.target === backdrop) closeModal();
        },
      },
      el(
        'div',
        { className: 'modal' },
        el(
          'div',
          { className: 'modal__header' },
          el(
            'div',
            {},
            el('span', {
              className: 'project-card__category',
              text: `${project.category} • ${project.year}`,
            }),
            el('h3', {
              id: 'project-modal-title',
              style: 'margin-top: 0.75rem; font-size: 1.5rem;',
              text: project.title,
            }),
            el('p', {
              style: 'margin-top: 0.4rem; color: var(--status-success); font-weight: 600; font-size: 0.9rem;',
              text: project.metric,
            })
          ),
          closeBtn
        ),
        el('p', { text: project.summary }),
        el(
          'div',
          { className: 'modal__section' },
          el('h4', { className: 'modal__section-title', text: 'Problem Statement' }),
          el('p', { text: project.problem })
        ),
        el(
          'div',
          { className: 'modal__section' },
          el('h4', { className: 'modal__section-title', text: 'Architecture & Engineering' }),
          el(
            'ul',
            { className: 'modal__list' },
            project.architecture.map((step) => el('li', { text: step }))
          )
        ),
        el(
          'div',
          { className: 'modal__section' },
          el('h4', { className: 'modal__section-title', text: 'Measured Impact' }),
          el(
            'ul',
            { className: 'modal__list' },
            project.impact.map((item) => el('li', { text: item }))
          )
        ),
        el(
          'div',
          { className: 'modal__footer' },
          createButton({
            label: 'Request Architecture Walkthrough',
            variant: 'primary',
            href: '#contact',
            iconName: 'arrowRight',
            onClick: closeModal,
          }),
          createButton({
            label: 'View Repository',
            variant: 'secondary',
            href: project.repoUrl,
            iconName: 'github',
            iconPosition: 'left',
          }),
          createButton({
            label: 'Close',
            variant: 'ghost',
            onClick: closeModal,
          })
        )
      )
    );

    activeKeyHandler = (event) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    document.addEventListener('keydown', activeKeyHandler);

    modalRoot.replaceChildren(backdrop);
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  renderProjects();

  return el(
    'section',
    { id: 'projects', className: 'section section--alt', 'aria-labelledby': 'projects-heading' },
    el(
      'div',
      { className: 'container' },
      createSectionHeading({
        eyebrow: 'Selected Work',
        title: 'Production AI systems & case studies.',
        subtitle:
          'Filter by specialization or open any case study to inspect the architecture, evaluation approach, and measurable business outcomes.',
        headingId: 'projects-heading',
      }),
      el(
        'div',
        { className: 'projects__toolbar' },
        el('div', { className: 'filter-group', role: 'group', 'aria-label': 'Filter projects by AI domain' }, ...filterButtons),
        countLabel
      ),
      grid
    )
  );
}
