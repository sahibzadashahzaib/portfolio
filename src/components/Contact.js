import { el, icon, showToast } from '../utils/dom.js';
import { createButton, createSectionHeading } from './widgets/index.js';

/**
 * Contact Component
 * Implements Nielsen Heuristics H1 (Status), H5 (Error Prevention),
 * H6 (Recognition via topic selector), and H9 (Diagnose & Recover from Errors).
 */
export function createContact({ profile }) {
  const MAX_MESSAGE_LEN = 1000;
  const MIN_MESSAGE_LEN = 20;

  const state = {
    touched: { name: false, email: false, topic: false, message: false },
    submitting: false,
  };

  // Form controls
  const nameInput = el('input', {
    id: 'contact-name',
    name: 'name',
    type: 'text',
    className: 'form-control',
    placeholder: 'e.g. Ayesha Khan',
    autocomplete: 'name',
    required: true,
    'aria-describedby': 'contact-name-error',
  });

  const emailInput = el('input', {
    id: 'contact-email',
    name: 'email',
    type: 'email',
    className: 'form-control',
    placeholder: 'e.g. ayesha@company.com',
    autocomplete: 'email',
    required: true,
    'aria-describedby': 'contact-email-error',
  });

  const topics = [
    'LLM / RAG System',
    'AI Agent Workflow',
    'Model Fine-Tuning & MLOps',
    'Full-Time AI Role / Advisory',
  ];

  const topicSelect = el(
    'select',
    {
      id: 'contact-topic',
      name: 'topic',
      className: 'form-control',
      required: true,
      'aria-describedby': 'contact-topic-error',
    },
    el('option', { value: '', text: 'Select a project or inquiry type...' }),
    topics.map((t) => el('option', { value: t, text: t }))
  );

  const messageCount = el('span', {
    className: 'form-hint',
    text: `0 / ${MAX_MESSAGE_LEN}`,
  });

  const messageInput = el('textarea', {
    id: 'contact-message',
    name: 'message',
    className: 'form-control',
    maxlength: String(MAX_MESSAGE_LEN),
    placeholder:
      'Share your goals, data sources, target timeline, or role details (minimum 20 characters)...',
    required: true,
    'aria-describedby': 'contact-message-error',
  });

  const errors = {
    name: el('span', { id: 'contact-name-error', className: 'form-error', role: 'alert' }),
    email: el('span', { id: 'contact-email-error', className: 'form-error', role: 'alert' }),
    topic: el('span', { id: 'contact-topic-error', className: 'form-error', role: 'alert' }),
    message: el('span', { id: 'contact-message-error', className: 'form-error', role: 'alert' }),
  };

  const bannerSlot = el('div', { 'aria-live': 'polite' });
  const submitBtnWrap = el('div');

  function renderSubmitButton(loading = false) {
    submitBtnWrap.replaceChildren(
      createButton({
        label: loading ? 'Sending Inquiry...' : 'Send Message',
        type: 'submit',
        variant: 'primary',
        size: 'lg',
        iconName: 'send',
        loading,
        disabled: loading,
      })
    );
  }

  renderSubmitButton(false);

  const validators = {
    name(value) {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters long.';
      return '';
    },
    email(value) {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your email address.';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailPattern.test(trimmed)) {
        return 'Please enter a valid email address (e.g. name@company.com).';
      }
      return '';
    },
    topic(value) {
      if (!value.trim()) return 'Please select an inquiry topic so I can prepare context.';
      return '';
    },
    message(value) {
      const trimmed = value.trim();
      if (!trimmed) return 'Please include a brief summary of your project or message.';
      if (trimmed.length < MIN_MESSAGE_LEN) {
        return `Please add at least ${MIN_MESSAGE_LEN - trimmed.length} more character(s) (minimum ${MIN_MESSAGE_LEN}).`;
      }
      return '';
    },
  };

  const inputs = {
    name: nameInput,
    email: emailInput,
    topic: topicSelect,
    message: messageInput,
  };

  function validateField(fieldName) {
    const inputEl = inputs[fieldName];
    const errorEl = errors[fieldName];
    const message = validators[fieldName](inputEl.value);

    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
      inputEl.removeAttribute('data-valid');
      errorEl.textContent = message;
      return false;
    }

    inputEl.removeAttribute('aria-invalid');
    inputEl.setAttribute('data-valid', 'true');
    errorEl.textContent = '';
    return true;
  }

  Object.keys(inputs).forEach((fieldName) => {
    const inputEl = inputs[fieldName];
    inputEl.addEventListener('blur', () => {
      state.touched[fieldName] = true;
      validateField(fieldName);
    });

    const eventType = fieldName === 'topic' ? 'change' : 'input';
    inputEl.addEventListener(eventType, () => {
      if (fieldName === 'message') {
        messageCount.textContent = `${inputEl.value.length} / ${MAX_MESSAGE_LEN}`;
      }
      if (state.touched[fieldName]) {
        validateField(fieldName);
      }
    });
  });

  function showBanner(type, title, text) {
    bannerSlot.replaceChildren(
      el(
        'div',
        { className: `form-banner form-banner--${type}`, role: type === 'error' ? 'alert' : 'status' },
        icon(type === 'error' ? 'alertCircle' : 'checkCircle'),
        el(
          'div',
          {},
          el('div', { className: 'form-banner__title', text: title }),
          el('div', { className: 'form-banner__text', text })
        )
      )
    );
  }

  function resetForm() {
    if (
      form.contains(document.activeElement) &&
      typeof document.activeElement.blur === 'function'
    ) {
      document.activeElement.blur();
    }
    form.reset();
    messageCount.textContent = `0 / ${MAX_MESSAGE_LEN}`;
    Object.keys(inputs).forEach((field) => {
      state.touched[field] = false;
      inputs[field].removeAttribute('aria-invalid');
      inputs[field].removeAttribute('data-valid');
      errors[field].textContent = '';
    });
  }

  const form = el(
    'form',
    {
      className: 'contact-form',
      novalidate: true,
      onSubmit: async (event) => {
        event.preventDefault();
        if (state.submitting) return;

        // Validate all fields and focus first invalid input for fast recovery
        const fieldOrder = ['name', 'email', 'topic', 'message'];
        let firstInvalid = null;

        fieldOrder.forEach((field) => {
          state.touched[field] = true;
          const isValid = validateField(field);
          if (!isValid && !firstInvalid) {
            firstInvalid = inputs[field];
          }
        });

        if (firstInvalid) {
          showBanner(
            'error',
            'Please fix the highlighted fields before sending.',
            'Each field below explains what is needed.'
          );
          firstInvalid.focus();
          return;
        }

        // Prevent double-submit & show live status
        state.submitting = true;
        renderSubmitButton(true);
        bannerSlot.replaceChildren();

        try {
          // Simulated async submission (supports simulated error testing if message includes "[test-error]")
          await new Promise((resolve) => setTimeout(resolve, 750));
          if (messageInput.value.toLowerCase().includes('[test-error]')) {
            throw new Error('Simulated network timeout. Your message draft was preserved.');
          }

          const senderName = nameInput.value.trim();
          const selectedTopic = topicSelect.value;
          resetForm();

          showBanner(
            'success',
            `Thanks, ${senderName}! Your inquiry has been received.`,
            `Topic: "${selectedTopic}". ${profile.responseTime}.`
          );
          showToast('Message sent successfully!', 'success');
        } catch (err) {
          showBanner(
            'error',
            'Unable to send message right now.',
            `${err.message} Please try again or email ${profile.email} directly.`
          );
          showToast('Submission failed — draft preserved.', 'error');
        } finally {
          state.submitting = false;
          renderSubmitButton(false);
        }
      },
    },
    bannerSlot,
    el(
      'div',
      { className: 'form-row' },
      el(
        'div',
        { className: 'form-field' },
        el('label', { for: 'contact-name', className: 'form-label' }, 'Full Name ', el('span', { className: 'form-required', text: '*' })),
        nameInput,
        errors.name
      ),
      el(
        'div',
        { className: 'form-field' },
        el('label', { for: 'contact-email', className: 'form-label' }, 'Work Email ', el('span', { className: 'form-required', text: '*' })),
        emailInput,
        errors.email
      )
    ),
    el(
      'div',
      { className: 'form-field' },
      el('label', { for: 'contact-topic', className: 'form-label' }, 'Inquiry Topic ', el('span', { className: 'form-required', text: '*' })),
      topicSelect,
      errors.topic
    ),
    el(
      'div',
      { className: 'form-field' },
      el(
        'div',
        { className: 'form-field__header' },
        el('label', { for: 'contact-message', className: 'form-label' }, 'Project Details ', el('span', { className: 'form-required', text: '*' })),
        messageCount
      ),
      messageInput,
      errors.message
    ),
    el(
      'div',
      { className: 'form-actions' },
      submitBtnWrap,
      createButton({
        label: 'Clear Form',
        variant: 'ghost',
        size: 'sm',
        onClick: () => {
          resetForm();
          bannerSlot.replaceChildren();
        },
      })
    )
  );

  // Copy email button (Recognition & Flexibility)
  const copyBtn = createButton({
    label: 'Copy',
    variant: 'secondary',
    size: 'sm',
    iconName: 'copy',
    iconPosition: 'left',
    ariaLabel: `Copy email address ${profile.email}`,
    onClick: async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        showToast('Email copied to clipboard!', 'success');
      } catch {
        showToast(`Email: ${profile.email}`, 'info');
      }
    },
  });

  const section = el(
    'section',
    { id: 'contact', className: 'section section--alt', 'aria-labelledby': 'contact-heading' },
    el(
      'div',
      { className: 'container' },
      createSectionHeading({
        eyebrow: 'Get in Touch',
        title: 'Let’s build your next AI system.',
        subtitle:
          'Have an AI product roadmap, RAG bottleneck, or senior engineering role in mind? Send a concise brief below.',
        headingId: 'contact-heading',
      }),
      el(
        'div',
        { className: 'contact__grid' },
        el(
          'div',
          { className: 'contact__info reveal' },
          el(
            'div',
            { className: 'contact__card' },
            el('h3', { style: 'font-size: 1.15rem;', text: 'Direct Channels' }),
            el('p', {
              style: 'font-size: 0.92rem; color: var(--text-muted);',
              text: `${profile.responseTime}. Available for consulting, architecture reviews, and full-time AI engineering leadership.`,
            }),
            el(
              'div',
              { className: 'contact__item' },
              el(
                'div',
                {},
                el('span', { className: 'contact__item-label', text: 'Email' }),
                el('a', {
                  href: `mailto:${profile.email}`,
                  className: 'contact__item-value',
                  text: profile.email,
                })
              ),
              copyBtn
            ),
            el(
              'div',
              { className: 'contact__item' },
              el(
                'div',
                {},
                el('span', { className: 'contact__item-label', text: 'Availability' }),
                el('span', { className: 'contact__item-value', text: profile.availability })
              )
            ),
            el(
              'div',
              { style: 'display: flex; gap: 0.75rem; flex-wrap: wrap; padding-top: 0.25rem;' },
              createButton({
                label: 'GitHub',
                variant: 'secondary',
                size: 'sm',
                href: profile.socials.github,
                iconName: 'github',
                iconPosition: 'left',
              }),
              createButton({
                label: 'LinkedIn',
                variant: 'secondary',
                size: 'sm',
                href: profile.socials.linkedin,
                iconName: 'linkedin',
                iconPosition: 'left',
              })
            )
          )
        ),
        form
      )
    )
  );

  return {
    element: section,
    selectTopic(topicValue) {
      if (topics.includes(topicValue)) {
        topicSelect.value = topicValue;
        state.touched.topic = true;
        validateField('topic');
      }
      section.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => nameInput.focus(), 350);
    },
  };
}
