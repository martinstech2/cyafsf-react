import { FORM_RECIPIENT_EMAIL } from '../config/formEmail.js';

const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${encodeURIComponent(FORM_RECIPIENT_EMAIL)}`;

/**
 * Sends form fields to FORM_RECIPIENT_EMAIL through FormSubmit.co.
 * @param {{ subject: string, replyTo?: string, fields: Record<string, string> }} options
 */
export async function sendFormEmail({ subject, replyTo, fields }) {
  const body = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    ...fields,
  };

  if (replyTo) {
    body._replyto = replyTo;
  }

  const res = await fetch(FORMSUBMIT_AJAX_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok || data.success === 'false') {
    throw new Error(data.message || 'Unable to send your message. Please try again.');
  }

  return data;
}

/** Short unique id for email subject lines (date + random suffix). */
export function uniqueFormRef(prefix) {
  const stamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix} | ${stamp} UTC | Ref ${suffix}`;
}
