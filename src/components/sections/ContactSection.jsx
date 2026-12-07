import { useContactForm, useScrollReveal } from '../../hooks';
import brandIconSvg from '../../assets/icons/6a64d9bf2d2279d5e3a43461_Icon.svg';
import emailIconSvg from '../../assets/icons/6a68c71154feca8b3ac8e091_icon-28.svg';
import chatIconSvg from '../../assets/icons/6a68c711a0215cf8485c3f57_icon-29.svg';
import clockIconSvg from '../../assets/icons/6a68c71154feca8b3ac8e097_icon-30.svg';
import checkIconSvg from '../../assets/icons/6a653860558f120d4039f6e8_check.svg';
import errorIconSvg from '../../assets/icons/error.svg';
import loaderSvg from '../../assets/icons/loader.svg';
import { Button, Input } from '../ui';
import { CONTACT_METHODS, CONTACT_PAGE_DATA } from '../../data/contactData';
import { FIELD_IDS } from '../../utils/contactForm';

const CONTACT_ICONS = {
  email: emailIconSvg,
  chat: chatIconSvg,
  clock: clockIconSvg,
  'response-time': clockIconSvg,
};

function ContactInfoColumn() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="w-full max-w-[558px] flex flex-col justify-between self-stretch"
    >
      <div>
        <div aria-hidden="true" className="mb-6 sm:mb-8 select-none">
          <img
            src={brandIconSvg}
            alt=""
            className="w-8 h-8 object-contain"
          />
        </div>

        <h1
          id="contact-heading"
          className="font-heading text-4xl lg:text-[63px] font-medium tracking-[-1.5px] sm:tracking-[-2px] lg:tracking-[-2.5px] text-primary leading-[1.15] mb-8 sm:mb-12"
        >
          Need help?
          <br />
          Get human support
        </h1>
      </div>

      <div className="space-y-0 max-w-[480px] mt-8 lg:mt-auto">
        {CONTACT_METHODS.map((item) => (
          <div key={item.id} className="border-b border-b-neutral-2">
            <div className="py-3.5 sm:py-4 flex items-center gap-3.5 text-[14.5px]">
              <img
                src={CONTACT_ICONS[item.icon] || CONTACT_ICONS[item.id]}
                alt=""
                className="w-4 h-4 shrink-0 object-contain"
                aria-hidden="true"
              />
              <div>
                <span className="font-semibold text-primary">{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="font-normal text-body hover:underline transition-colors focus-ring rounded"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="font-normal text-body">{item.value}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactSuccessView({ onReset }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="py-12 flex flex-col items-center text-center gap-4"
    >
      <div className="w-12 h-12 rounded-full bg-surface-alt text-accent flex items-center justify-center mb-1">
        <img
          src={checkIconSvg}
          alt=""
          className="w-6 h-6 object-cover"
          aria-hidden="true"
        />
      </div>
      <h2 className="font-heading text-2xl font-bold tracking-tight text-primary">
        Message sent!
      </h2>
      <p className="font-heading text-sm text-body leading-relaxed max-w-sm">
        Thank you for getting in touch. Our team will review your message and respond within 1 business day.
      </p>
      <Button
        type="button"
        variant="outline"
        onClick={onReset}
        className="mt-4"
      >
        Send another message
      </Button>
    </div>
  );
}

function ContactErrorView({ errorMessage, onRetry }) {
  return (
    <div
      role="alert"
      className="py-12 flex flex-col items-center text-center gap-4"
    >
      <div className="w-12 h-12 rounded-full bg-[#F7D4D2] flex items-center justify-center mb-1">
        <img
          aria-hidden="true"
          alt=''
          className="w-6 h-6 object-cover"
          src={errorIconSvg}
        />
      </div>
      <h2 className="font-heading text-2xl font-bold tracking-tight text-primary">
        Failed to send message
      </h2>
      <p className="font-heading text-sm text-body leading-relaxed max-w-sm">
        {errorMessage || 'Something went wrong. Please check your connection and try again.'}
      </p>
      <Button
        type="button"
        variant="outline"
        onClick={onRetry}
        className="mt-4"
      >
        Try again
      </Button>
    </div>
  );
}

function SubmitButtonContent({ isSubmitting }) {
  if (isSubmitting) {
    return (
      <span className="inline-flex items-center justify-center gap-2">
        <img
          src={loaderSvg}
          alt=""
          aria-hidden="true"
          className="w-4 h-4 shrink-0 brightness-0 invert"
        />
        <span>Sending...</span>
      </span>
    );
  }
  return 'Send Message';
}

function ContactForm({
  formData,
  fieldErrors,
  botcheck,
  setBotcheck,
  isSubmitting,
  onChange,
  onBlur,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {/* Honeypot spam protection */}
      <input
        type="checkbox"
        name="botcheck"
        checked={Boolean(botcheck)}
        onChange={(e) => setBotcheck(e.target.checked ? 'true' : '')}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
      />

      <Input
        label="Name"
        id={FIELD_IDS.name}
        name="name"
        type="text"
        autoComplete="name"
        placeholder="Enter your full name"
        required
        disabled={isSubmitting}
        error={fieldErrors.name}
        className="rounded-lg placeholder:text-neutral-1/50"
        value={formData.name}
        onChange={onChange}
        onBlur={onBlur}
      />

      <Input
        label="Email address"
        id={FIELD_IDS.email}
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        disabled={isSubmitting}
        error={fieldErrors.email}
        className="rounded-lg placeholder:text-neutral-1/50"
        value={formData.email}
        onChange={onChange}
        onBlur={onBlur}
      />

      <Input
        label="Subject"
        id={FIELD_IDS.subject}
        name="subject"
        type="text"
        placeholder="Write a subject line"
        required
        disabled={isSubmitting}
        error={fieldErrors.subject}
        className="rounded-lg placeholder:text-neutral-1/50"
        value={formData.subject}
        onChange={onChange}
        onBlur={onBlur}
      />

      <Input
        as="textarea"
        rows={4}
        label="Message"
        id={FIELD_IDS.message}
        name="message"
        placeholder="Tell us how we can help"
        required
        disabled={isSubmitting}
        error={fieldErrors.message}
        className="rounded-lg placeholder:text-neutral-1/50 resize-y"
        value={formData.message}
        onChange={onChange}
        onBlur={onBlur}
      />

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          flip={!isSubmitting}
          className="w-full py-3.5 text-[15px] font-semibold rounded-full border-0 shadow-none"
        >
          <SubmitButtonContent isSubmitting={isSubmitting} />
        </Button>
      </div>

      <p className="text-center font-ui text-xs sm:text-sm text-body pt-1">
        <span className="font-semibold text-primary">Note:</span>{' '}
        {CONTACT_PAGE_DATA.note}
      </p>
    </form>
  );
}

/**
 * ContactSection — Presentational layout for the Contact Page.
 * Validation, API submission, and form state are handled by useContactForm & utils/contactForm.
 */
export default function ContactSection({ className = '' }) {
  const [containerRef, isVisible] = useScrollReveal();
  const {
    formData,
    fieldErrors,
    botcheck,
    setBotcheck,
    status,
    submitError,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    handleRetry,
    handleReset,
  } = useContactForm();

  return (
    <div
      ref={containerRef}
      className={`w-full max-w-[1200px] flex flex-col md:flex-row justify-between gap-8 lg:gap-16 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`.trim()}
    >
      <ContactInfoColumn />

      <section
        aria-label="Contact submission form container"
        className="w-full max-w-[486px] flex justify-center lg:justify-end"
      >
        <div className="w-full bg-surface rounded-2xl p-5 md:p-6">
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {status === 'submitting'
              ? 'Sending your message...'
              : status === 'success'
              ? 'Message sent! Thank you for getting in touch.'
              : status === 'error'
              ? submitError || 'Failed to send message.'
              : ''}
          </div>
          {status === 'success' ? (
            <ContactSuccessView onReset={handleReset} />
          ) : status === 'error' ? (
            <ContactErrorView errorMessage={submitError} onRetry={handleRetry} />
          ) : (
            <ContactForm
              formData={formData}
              fieldErrors={fieldErrors}
              botcheck={botcheck}
              setBotcheck={setBotcheck}
              isSubmitting={isSubmitting}
              onChange={handleChange}
              onBlur={handleBlur}
              onSubmit={handleSubmit}
            />
          )}
        </div>
      </section>
    </div>
  );
}
