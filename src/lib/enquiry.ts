// Appointment requests. The site is static (no server-side form handler), so a validated request is
// handed to the visitor's e-mail client, pre-addressed to Marquis Manor with the form contents.
import { CONTACT, SITE } from '@/content/marquis';

export type EnquiryValues = Partial<Record<'name' | 'email' | 'phone' | 'city' | 'location' | 'message', unknown>>;

const line = (label: string, v: unknown) => (typeof v === 'string' && v.trim() ? `${label}: ${v.trim()}\n` : '');

export function enquiryMailto(values: EnquiryValues): string {
  const name = typeof values.name === 'string' ? values.name.trim() : '';
  const subject = `Appointment request${name ? ` — ${name}` : ''}`;
  const body =
    `Hello ${SITE.name},\n\nI would like to book an appointment to view your luxury catalogue.\n\n` +
    line('Name', values.name) +
    line('Email', values.email) +
    line('Phone', values.phone) +
    line('City', values.city) +
    line('Location of project', values.location) +
    (typeof values.message === 'string' && values.message.trim() ? `\n${values.message.trim()}\n` : '');
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Opens the visitor's e-mail client with the request (no navigation away from the page). */
export function sendEnquiry(values: EnquiryValues) {
  const a = document.createElement('a');
  a.href = enquiryMailto(values);
  a.rel = 'noopener';
  a.click();
}
