const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const FIELD_IDS = {
  name: 'full-name',
  email: 'email-address',
  subject: 'subject',
  message: 'message',
};

export const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const REQUIRED_MESSAGES = {
  name: 'Please enter your full name.',
  email: 'Please enter your email address.',
  subject: 'Please enter a subject line.',
  message: 'Please enter a message.',
};

/** Validates a single contact form field and returns an error string or ''. */
export function validateContactField(name, value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) {
    return REQUIRED_MESSAGES[name] ?? '';
  }
  if (name === 'email' && !EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

/** Validates all contact form fields and returns { errors, isValid }. */
export function validateContactForm(values) {
  const errors = {};
  for (const field of Object.keys(INITIAL_FORM_DATA)) {
    const err = validateContactField(field, values[field]);
    if (err) errors[field] = err;
  }
  return { errors, isValid: Object.keys(errors).length === 0 };
}

/** Submits the validated contact payload to the serverless API endpoint. */
export async function submitContactForm({ name, email, subject, message, botcheck }) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      botcheck,
    }),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Unable to send your message right now. Please try again.');
  }
  return data;
}
