import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import './Contact.css';

const {
  VITE_EMAILJS_SERVICE_ID: serviceId,
  VITE_EMAILJS_TEMPLATE_ID: templateId,
  VITE_EMAILJS_PUBLIC_KEY: publicKey,
} = import.meta.env;

const statusMessages = {
  unavailable: 'O formulário está temporariamente indisponível. Entre em contato pelo LinkedIn.',
  sending: 'Enviando sua mensagem…',
  sent: 'Mensagem enviada! Responderei pelo e-mail que você informou.',
  error: 'Não foi possível enviar sua mensagem. Tente novamente em instantes.',
};

const contacts = [
  {
    type: 'github',
    label: 'GitHub',
    sublabel: '@marian4cost',
    url: 'https://github.com/marian4cost',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    type: 'linkedin',
    label: 'LinkedIn',
    sublabel: 'Mariana Costa',
    url: 'https://www.linkedin.com/in/mariana-costa-a702aa281/',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const sectionRef = useScrollAnimation();
  const isSending = useRef(false);
  const isConfigured = Boolean(serviceId && templateId && publicKey);
  const [status, setStatus] = useState(isConfigured ? 'idle' : 'unavailable');
  const sending = status === 'sending';

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isConfigured || isSending.current) return;

    const form = event.currentTarget;
    isSending.current = true;
    setStatus('sending');

    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      isSending.current = false;
    }
  }

  return (
    <section className="contact" id="contato" ref={sectionRef}>
      <div className="contact__header">
        <h2 className="contact__title fade-in">Vamos conversar?</h2>
        <div className="contact__underline fade-in"></div>
        <p className="contact__subtitle fade-in">
          Conte um pouco sobre seu projeto e como posso ajudar com seus dados.
        </p>
      </div>

      <div className="contact__layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__row">
            <div className="contact-form__field">
              <label htmlFor="contact-name">Nome</label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                maxLength={100}
                readOnly={sending}
                required
              />
            </div>
            <div className="contact-form__field">
              <label htmlFor="contact-email">E-mail</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                readOnly={sending}
                required
              />
            </div>
          </div>
          <div className="contact-form__field">
            <label htmlFor="contact-message">Mensagem</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              maxLength={3000}
              readOnly={sending}
              required
            />
          </div>
          <button className="contact-form__submit" type="submit" disabled={!isConfigured || sending}>
            {sending ? 'Enviando…' : 'Enviar mensagem'}
          </button>
          <p className="contact-form__status" data-status={status} role="status">
            {statusMessages[status]}
          </p>
        </form>

        <div className="contact__grid">
          {contacts.map((contact, index) => (
            <a
              key={contact.type}
              href={contact.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card fade-in"
              data-type={contact.type}
              style={{ transitionDelay: `${index * 150}ms` }}
              id={`contact-${contact.type}`}
            >
              <div className="contact-card__icon">{contact.icon}</div>
              <h3 className="contact-card__label">{contact.label}</h3>
              <span className="contact-card__sublabel">{contact.sublabel}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
