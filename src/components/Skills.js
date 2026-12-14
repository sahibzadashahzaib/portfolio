import { el } from '../utils/dom.js';
import { createSectionHeading, createSkillCard } from './widgets/index.js';

/**
 * Skills Component
 * Renders structured SkillCard widgets across core AI engineering domains.
 */
export function createSkills({ skills }) {
  return el(
    'section',
    { id: 'skills', className: 'section', 'aria-labelledby': 'skills-heading' },
    el(
      'div',
      { className: 'container' },
      createSectionHeading({
        eyebrow: 'Technical Stack',
        title: 'Full-stack AI engineering capabilities.',
        subtitle:
          'From training and quantization to retrieval architecture, agentic orchestration, and low-latency API serving.',
        headingId: 'skills-heading',
      }),
      el(
        'div',
        { className: 'skills__grid' },
        skills.map((skill) => createSkillCard({ skill }))
      )
    )
  );
}
