import { useState } from 'react';
import { useScrollReveal } from '../../hooks';
import brandIconSvg from '../../assets/icons/6a64d9bf2d2279d5e3a43461_Icon.svg';
import emailIconSvg from '../../assets/icons/6a68c71154feca8b3ac8e091_icon-28.svg';
import chatIconSvg from '../../assets/icons/6a68c711a0215cf8485c3f57_icon-29.svg';
import clockIconSvg from '../../assets/icons/6a68c71154feca8b3ac8e097_icon-30.svg';
import checkIconSvg from '../../assets/icons/6a653860558f120d4039f6e8_check.svg';
import { Button, Input } from '../ui';
import { CONTACT_METHODS, CONTACT_PAGE_DATA } from '../../data/contactData';

const CONTACT_ICONS = {
  email: emailIconSvg,
  chat: chatIconSvg,
  clock: clockIconSvg,
  'response-time': clockIconSvg,
};

/**
 * ContactSection — Main Content Area of the Contact Page
 *
 * Matches the Geeio screenshot and export/contact.html specifications:
 *   - Botanical brand icon accent using 6a64d9bf2d2279d5e3a43461_Icon.svg
 *   - Contact method SVG icons:
 *       • Email: 6a68c71154feca8b3ac8e091_icon-28.svg
 *       • Live chat: 6a68c711a0215cf8485c3f57_icon-29.svg
 *       • Response time: 6a68c71154feca8b3ac8e097_icon-30.svg
 *   - Editorial display heading with negative tracking
 *   - Contact methods list aligned at bottom with semibold labels, brand SVG icons, and exact dividers
 *   - Flat, borderless, and shadowless form panel (bg-surface, rounded-2xl)
 *   - Reusable Input primitives with rounded-lg fields and pill primary Button
 */
export default function ContactSection({ className = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [containerRef, isVisible] = useScrollReveal();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
    setIsSubmitted(false);
  };

  return (
    <div
      ref={containerRef}
      className={`w-full max-w-[1200px] flex flex-col md:flex-row justify-between gap-8 lg:gap-16 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`.trim()}
    >
      {/* ── BEGIN: LeftInfoColumn ──────────────────────────────────── */}
      <section
        aria-labelledby="contact-heading"
        className="w-full max-w-[558px] flex flex-col justify-between self-stretch"
      >
        <div>
          {/* Botanical brand icon accent */}
          <div aria-hidden="true" className="mb-6 sm:mb-8 select-none">
            <img
              src={brandIconSvg}
              alt=""
              className="w-8 h-8 object-contain"
            />
          </div>

          {/* Main Display Heading with negative tracking */}
          <h1
            id="contact-heading"
            className="font-heading text-4xl lg:text-[63px] font-medium tracking-[-1.5px] sm:tracking-[-2px] lg:tracking-[-2.5px] text-primary leading-[1.15] mb-8 sm:mb-12"
          >
            Need help?
            <br />
            Get human support
          </h1>
        </div>

        {/* Contact Methods List */}
        <div className="space-y-0 max-w-[480px] mt-8 lg:mt-auto">
          {CONTACT_METHODS.map((item) => (
            <div key={item.id} className='border-b border-b-neutral-2'>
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
      {/* ── END: LeftInfoColumn ────────────────────────────────────── */}

      {/* ── BEGIN: RightFormColumn ─────────────────────────────────── */}
      <section
        aria-label="Contact submission form container"
        className="w-full max-w-[486px] flex justify-center lg:justify-end"
      >
        {/* Form panel: Flat surface background, rounded-2xl, borderless and shadowless */}
        <div className="w-full bg-surface rounded-2xl p-5 md:p-6">
          {isSubmitted ? (
            <div className="py-12 flex flex-col items-center text-center gap-4">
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
                onClick={handleReset}
                className="mt-4"
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Input: Name */}
              <Input
                label="Name"
                id="full-name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
                className="rounded-lg placeholder:text-neutral-1/50"
                value={formData.name}
                onChange={handleChange}
              />

              {/* Input: Email address */}
              <Input
                label="Email address"
                id="email-address"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className="rounded-lg placeholder:text-neutral-1/50"
                value={formData.email}
                onChange={handleChange}
              />

              {/* Input: Subject */}
              <Input
                label="Subject"
                id="subject"
                name="subject"
                type="text"
                placeholder="Write a subject line"
                required
                className="rounded-lg placeholder:text-neutral-1/50"
                value={formData.subject}
                onChange={handleChange}
              />

              {/* Input: Message */}
              <Input
                as="textarea"
                rows={4}
                label="Message"
                id="message"
                name="message"
                placeholder="Tell us how we can help"
                required
                className="rounded-lg placeholder:text-neutral-1/50 resize-y"
                value={formData.message}
                onChange={handleChange}
              />

              {/* Submit Button */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full py-3.5 text-[15px] font-semibold rounded-full border-0 shadow-none"
                >
                  Send Message
                </Button>
              </div>

              {/* Form Footer Note */}
              <p className="text-center font-ui text-xs sm:text-sm text-body pt-1">
                <span className="font-semibold text-primary">Note:</span>{' '}
                {CONTACT_PAGE_DATA.note}
              </p>
            </form>
          )}
        </div>
      </section>
      {/* ── END: RightFormColumn ───────────────────────────────────── */}
    </div>
  );
}
