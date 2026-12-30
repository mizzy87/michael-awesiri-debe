import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './ui/SectionHeader';

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

interface ContactProps {
  subject: string;
  onSubjectChange: (value: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'delivered'; note: string }
  | { type: 'mailto-opened'; mailtoUrl: string; whatsappUrl: string; formattedBody: string }
  | { type: 'error'; note: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact({ subject, onSubjectChange }: ContactProps) {
  const [form, setForm] = useState<Omit<FormState, 'subject'>>({
    fullName: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>({ type: 'idle' });
  const [copied, setCopied] = useState(false);

  const fullForm: FormState = { ...form, subject };

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject for your enquiry.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    if (field === 'subject') {
      onSubjectChange(value);
    } else {
      setForm((prev) => ({ ...prev, [field]: value }));
    }
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(fullForm);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined;

    if (endpoint && endpoint.trim().length > 0) {
      setStatus({ type: 'submitting' });
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: fullForm.fullName.trim(),
            email: fullForm.email.trim(),
            subject: fullForm.subject.trim(),
            message: fullForm.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error(`Submission returned status ${response.status}`);
        }

        setStatus({
          type: 'delivered',
          note: 'Your message was transmitted to the configured contact endpoint.',
        });
        setForm({ fullName: '', email: '', message: '' });
        onSubjectChange('');
      } catch {
        setStatus({
          type: 'error',
          note: 'Could not reach the form endpoint. Please send your message directly via Email or WhatsApp below.',
        });
      }
      return;
    }

    // Honest client-side dispatch when no server endpoint is attached:
    // Opens the user's real email client with the validated message pre-filled
    // and clearly explains that delivery happens once confirmed in their mail app.
    const formattedBody = [
      `Name: ${fullForm.fullName.trim()}`,
      `Email: ${fullForm.email.trim()}`,
      '',
      fullForm.message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
      fullForm.subject.trim()
    )}&body=${encodeURIComponent(formattedBody)}`;

    const whatsappText = `Hello Michael,\n\nSubject: ${fullForm.subject.trim()}\nName: ${fullForm.fullName.trim()}\nEmail: ${fullForm.email.trim()}\n\n${fullForm.message.trim()}`;
    const whatsappUrl = `https://wa.me/${PROFILE.contact.whatsappNumber}?text=${encodeURIComponent(
      whatsappText
    )}`;

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setStatus({
      type: 'mailto-opened',
      mailtoUrl,
      whatsappUrl,
      formattedBody: `To: ${PROFILE.contact.email}\nSubject: ${fullForm.subject.trim()}\n\n${formattedBody}`,
    });
  };

  const handleCopyMessage = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const linkedInSocial = PROFILE.socials.find((s) => s.label === 'LinkedIn');

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 bg-[#0F1013]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="10"
          eyebrow="Contact"
          title="Let’s build something"
          italicAccent="worth remembering."
          rightMeta="Lagos State, Nigeria"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <p className="text-base sm:text-lg leading-[1.7] text-[#92959D]">
              Available for employment opportunities, client websites, AI-assisted
              digital builds and creative collaborations. Reach out directly through any
              channel below or send a structured enquiry.
            </p>

            {/* Verified Direct Channel Ledger */}
            <div className="border-t border-white/10 divide-y divide-white/10">
              {/* Email */}
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="group flex items-center justify-between gap-4 py-5 hover:pl-2 transition-all"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 border border-white/12 bg-[#0B0B0D] flex items-center justify-center shrink-0 group-hover:border-[#287BFF] transition-colors">
                    <Mail className="w-4 h-4 text-[#287BFF]" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#92959D]">
                      Email
                    </span>
                    <span className="block text-sm sm:text-base font-medium text-white truncate">
                      {PROFILE.contact.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#92959D] group-hover:text-[#287BFF] shrink-0 transition-colors" />
              </a>

              {/* WhatsApp */}
              <a
                href={PROFILE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 hover:pl-2 transition-all"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 border border-white/12 bg-[#0B0B0D] flex items-center justify-center shrink-0 group-hover:border-[#287BFF] transition-colors">
                    <MessageCircle className="w-4 h-4 text-[#287BFF]" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#92959D]">
                      WhatsApp
                    </span>
                    <span className="block text-sm sm:text-base font-medium text-white">
                      {PROFILE.contact.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#92959D] group-hover:text-[#287BFF] shrink-0 transition-colors" />
              </a>

              {/* Phone Call */}
              <a
                href={PROFILE.contact.phoneHref}
                className="group flex items-center justify-between gap-4 py-5 hover:pl-2 transition-all"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 border border-white/12 bg-[#0B0B0D] flex items-center justify-center shrink-0 group-hover:border-[#287BFF] transition-colors">
                    <Phone className="w-4 h-4 text-[#287BFF]" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#92959D]">
                      Phone Call
                    </span>
                    <span className="block text-sm sm:text-base font-medium text-white">
                      {PROFILE.contact.phoneDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#92959D] group-hover:text-[#287BFF] shrink-0 transition-colors" />
              </a>

              {/* LinkedIn (Clean Placeholder Until URL Is Supplied) */}
              {linkedInSocial?.href ? (
                <a
                  href={linkedInSocial.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-5 hover:pl-2 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-white/12 bg-[#0B0B0D] flex items-center justify-center shrink-0 group-hover:border-[#287BFF]">
                      <LinkedInIcon className="w-4 h-4 text-[#287BFF]" />
                    </div>
                    <div>
                      <span className="block font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#92959D]">
                        LinkedIn
                      </span>
                      <span className="block text-sm sm:text-base font-medium text-white">
                        {linkedInSocial.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#92959D] group-hover:text-[#287BFF]" />
                </a>
              ) : (
                <div className="flex items-center justify-between gap-4 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-white/12 bg-[#0B0B0D] flex items-center justify-center shrink-0">
                      <LinkedInIcon className="w-4 h-4 text-[#92959D]" />
                    </div>
                    <div>
                      <span className="block font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#92959D]">
                        LinkedIn
                      </span>
                      <span className="block text-sm text-[#92959D]">
                        Profile URL placeholder — ready to connect
                      </span>
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1 border border-white/10 text-[#92959D]">
                    Pending
                  </span>
                </div>
              )}

              {/* Location */}
              <div className="flex items-center gap-4 py-5">
                <div className="w-10 h-10 border border-white/12 bg-[#0B0B0D] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#287BFF]" />
                </div>
                <div>
                  <span className="block font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#92959D]">
                    Location
                  </span>
                  <span className="block text-sm sm:text-base font-medium text-white">
                    {PROFILE.contact.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Functional Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 bg-[#0B0B0D] border border-white/12 p-6 sm:p-10 lg:p-12"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-8">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#287BFF]">
                  Direct Enquiry Form
                </p>
                <h3 className="mt-1 text-xl sm:text-2xl font-semibold text-white tracking-[-0.02em]">
                  Send a Message
                </h3>
              </div>
              <span className="hidden sm:inline-block font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#92959D]">
                All Fields Required
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D] mb-2.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    placeholder="Your full name"
                    className={`w-full bg-[#18191D] border px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:outline-none ${
                      errors.fullName
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-white/12 focus:border-[#287BFF]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-2 text-xs text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D] mb-2.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className={`w-full bg-[#18191D] border px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-white/12 focus:border-[#287BFF]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-2 text-xs text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D] mb-2.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={fullForm.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Role opportunity, website project or collaboration"
                  className={`w-full bg-[#18191D] border px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:outline-none ${
                    errors.subject
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/12 focus:border-[#287BFF]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-2 text-xs text-red-400 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#92959D] mb-2.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share details about the opportunity, project scope, or timeline..."
                  className={`w-full bg-[#18191D] border px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:outline-none resize-y ${
                    errors.message
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/12 focus:border-[#287BFF]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-2 text-xs text-red-400 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#287BFF] hover:bg-[#1D6AE8] disabled:opacity-60 text-white px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
                <p className="text-xs text-[#92959D]">
                  Direct recipient:{' '}
                  <span className="text-white">{PROFILE.contact.email}</span>
                </p>
              </div>

              {/* Honest Submission Status Feedback (Never Fakes Delivery) */}
              {status.type === 'delivered' && (
                <div
                  role="status"
                  className="p-4 border border-[#287BFF] bg-[#18191D] text-sm text-white flex items-start gap-3"
                >
                  <Check className="w-4 h-4 text-[#287BFF] shrink-0 mt-0.5" />
                  <p>{status.note}</p>
                </div>
              )}

              {status.type === 'mailto-opened' && (
                <div
                  role="status"
                  className="p-5 border border-[#287BFF]/60 bg-[#18191D] space-y-4"
                >
                  <div className="space-y-1.5">
                    <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#287BFF]">
                      Action Required to Complete Sending
                    </p>
                    <p className="text-sm text-white/90 leading-relaxed">
                      Your message has been prepared for your email app addressed to{' '}
                      <strong className="text-white">{PROFILE.contact.email}</strong>.
                      It is only sent once you confirm and press Send in your email
                      client—or send it immediately via WhatsApp below.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={status.mailtoUrl}
                      className="inline-flex items-center gap-2 border border-white/20 hover:border-[#287BFF] bg-[#0B0B0D] px-4 py-2.5 text-xs font-medium text-white transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#287BFF]" />
                      <span>Re-open Email Draft</span>
                    </a>
                    <a
                      href={status.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-white/20 hover:border-[#287BFF] bg-[#0B0B0D] px-4 py-2.5 text-xs font-medium text-white transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#287BFF]" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyMessage(status.formattedBody)}
                      className="inline-flex items-center gap-2 border border-white/20 hover:border-white/50 bg-[#0B0B0D] px-4 py-2.5 text-xs font-medium text-[#92959D] hover:text-white transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#287BFF]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="p-4 border border-red-400/50 bg-[#18191D] text-sm text-red-300 flex items-start gap-3"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>{status.note}</p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
