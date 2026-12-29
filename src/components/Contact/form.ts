import emailjs from '@emailjs/browser';
import { ContactFormValues, ContactFormErrors } from './types';

export const emptyForm: ContactFormValues = {
  from_name: '',
  from_email: '',
  subject: '',
  message: ''
};

export function validate(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const hasLetter = new RegExp('\\p{L}', 'u');

  if (!hasLetter.test(values.from_name)) errors.from_name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.from_email.trim())) {
    errors.from_email = 'Enter a valid email address.';
  }
  if (!hasLetter.test(values.subject)) errors.subject = 'Add a short subject.';
  if (values.message.trim() && !hasLetter.test(values.message)) {
    errors.message = 'Include a few words in your message.';
  }
  return errors;
}

export function sendContact(values: ContactFormValues) {
  return emailjs.send(
    process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_tox7kqs',
    process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_nv7k7mj',
    {
      to_email: process.env.REACT_APP_CONTACT_RECEIVER_EMAIL || 'biplabmandalvip@gmail.com',
      from_email: values.from_email.trim(),
      from_name: values.from_name.trim(),
      subject: values.subject.trim(),
      message: values.message.trim()
    },
    process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'SybVGsYS52j2TfLbi'
  );
}
