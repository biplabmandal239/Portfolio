import { FormEvent, useState } from 'react';
import {
  FiArrowUpRight,
  FiCheck,
  FiGithub,
  FiLinkedin,
  FiLoader,
  FiMail,
  FiMessageSquare,
  FiSend,
  FiUser
} from 'react-icons/fi';
import { Bio } from '../../data/constants';
import { emptyForm, sendContact, validate } from './form';
import { ContactFieldName, ContactFormErrors } from './types';
import PaperPlane from './PaperPlane';
import { ContactSection } from './style';

const fields = [
  { name: 'from_name', label: 'Name', hint: 'Your name', Icon: FiUser },
  { name: 'from_email', label: 'Email', hint: 'you@example.com', Icon: FiMail },
  { name: 'subject', label: 'Subject', hint: 'What’s this about?' },
  { name: 'message', label: 'Message', hint: 'Tell me a little more…' }
] as const;

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const sending = status === 'sending';

  function update(name: ContactFieldName, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) setErrors({ ...errors, [name]: validate(next)[name] });
    if (status !== 'idle') setStatus('idle');
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || status === 'sent') return;

    const problems = validate(values);
    setErrors(problems);
    const firstError = fields.find((field) => problems[field.name]);
    if (firstError) {
      event.currentTarget.querySelector<HTMLElement>('[name="' + firstError.name + '"]')?.focus();
      return;
    }

    setStatus('sending');
    try {
      await sendContact(values);
      setValues(emptyForm);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <ContactSection className="wrap block" id="contact" data-status={status}>
      <div className="invitation">
        <p className="kicker">Get in touch</p>
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <p className="intro-text">
          Have a project in mind or a role to discuss? I’d love to hear what you’re working on.
        </p>
        <div className="networks">
          <a href={Bio.linkedin} target="_blank" rel="noreferrer">
            <FiLinkedin />
            LinkedIn
            <FiArrowUpRight />
          </a>
          <a href={Bio.github} target="_blank" rel="noreferrer">
            <FiGithub />
            GitHub
            <FiArrowUpRight />
          </a>
        </div>
        <PaperPlane />
      </div>
      <form onSubmit={submit} noValidate aria-labelledby="contact-title">
        <h3 id="contact-title">
          <FiMessageSquare /> Send a message
        </h3>
        {fields.map((field) => {
          const { name, label, hint } = field;
          const error = errors[name];
          const props = {
            id: 'contact-' + name,
            name,
            value: values[name],
            placeholder: hint,
            disabled: sending,
            'aria-invalid': !!error,
            'aria-describedby': error ? name + '-error' : undefined,
            onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
              update(name, event.target.value)
          };
          return (
            <div className={'field ' + name} key={name}>
              <label htmlFor={props.id}>
                {label}
                {name === 'message' && <span>Optional</span>}
              </label>
              <div className="control">
                {'Icon' in field && <field.Icon aria-hidden="true" />}
                {name === 'message' ? (
                  <textarea {...props} rows={4} />
                ) : (
                  <input
                    {...props}
                    required
                    type={name === 'from_email' ? 'email' : 'text'}
                    autoComplete={
                      name === 'from_name' ? 'name' : name === 'from_email' ? 'email' : 'off'
                    }
                  />
                )}
              </div>
              {error && (
                <p className="error" id={name + '-error'} role="alert">
                  {error}
                </p>
              )}
            </div>
          );
        })}
        <button
          className="btn primary"
          type="submit"
          disabled={sending || status === 'sent'}
          aria-live="polite"
        >
          {sending ? (
            <>
              Sending… <FiLoader />
            </>
          ) : status === 'sent' ? (
            <>
              <FiCheck /> Message sent
            </>
          ) : (
            <>
              Send message <FiSend />
            </>
          )}
        </button>
        {status === 'failed' && (
          <p className="error" role="alert">
            Your message couldn’t be sent. Please try again or reach out on LinkedIn.
          </p>
        )}
      </form>
    </ContactSection>
  );
}
