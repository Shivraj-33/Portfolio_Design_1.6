import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { profileData } from '../data/profile';
import {
  DURATION,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
  fadeDown,
  fadeUp,
} from '../motion/presets';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface SubmissionReceipt {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  subject: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const validateClient = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (minimum 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      errors.subject = 'Please provide a concise subject.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please enter a message of at least 10 characters.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    if (!validateClient()) return;

    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setErrorMessage(data.error || 'Unable to submit inquiry. Please verify your entries.');
        setStatus('error');
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        receivedAt: data.receivedAt,
        fullName: data.summary.fullName,
        subject: data.summary.subject,
      });
      setForm({ fullName: '', email: '', subject: '', message: '' });
      setFieldErrors({});
      setStatus('success');
    } catch {
      setErrorMessage('Network error while contacting the server. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Left Institutional Coordinates */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE.default}
        className="lg:col-span-5 space-y-6"
      >
        <div className="border border-[#12263F]/12 bg-white p-6 sm:p-8 transition-colors duration-200 hover:border-[#12263F]/25">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#98522E]">
            Institutional Coordinates
          </p>
          <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#12263F]">
            Academic &amp; Administrative Office
          </h3>

          <dl className="mt-6 space-y-5 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#556272]">
                Primary Affiliation
              </dt>
              <dd className="mt-1 leading-relaxed text-[#1A202C]">
                {profileData.contact.institutionalAddress}
              </dd>
            </div>

            <div className="border-t border-[#12263F]/10 pt-4">
              <dt className="text-xs uppercase tracking-wider text-[#556272]">
                {profileData.contact.officialEmail.label}
              </dt>
              <dd className="mt-1 font-mono text-xs text-[#98522E]">
                <a
                  href={profileData.contact.officialEmail.href}
                  className="editorial-link-underline"
                >
                  {profileData.contact.officialEmail.value}
                </a>
              </dd>
            </div>

            <div className="border-t border-[#12263F]/10 pt-4">
              <dt className="text-xs uppercase tracking-wider text-[#556272]">
                {profileData.contact.officePhone.label}
              </dt>
              <dd className="mt-1 font-mono text-xs text-[#1A202C]">
                <a href={profileData.contact.officePhone.href} className="editorial-link-underline">
                  {profileData.contact.officePhone.value}
                </a>
              </dd>
            </div>

            <div className="border-t border-[#12263F]/10 pt-4">
              <dt className="text-xs uppercase tracking-wider text-[#556272]">
                Academic &amp; Professional Profiles
              </dt>
              <dd className="mt-2 space-y-1.5 text-xs text-[#12263F]">
                <p>
                  <a
                    href={profileData.contact.linkedIn.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link-underline inline-block hover:text-[#98522E] hover:translate-x-0.5 transition-all duration-200"
                  >
                    {profileData.contact.linkedIn.label} · {profileData.contact.linkedIn.value}
                  </a>
                </p>
                {profileData.contact.academicProfiles.map((prof) => (
                  <p key={prof.label}>
                    <a
                      href={prof.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link-underline inline-block hover:text-[#98522E] hover:translate-x-0.5 transition-all duration-200"
                    >
                      {prof.label} · {prof.value}
                    </a>
                  </p>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </motion.div>

      {/* Right Functional Inquiry Form */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE.default}
        custom={0.08}
        className="lg:col-span-7"
      >
        <div className="border border-[#12263F]/12 bg-white p-6 sm:p-9 transition-colors duration-200 hover:border-[#12263F]/25">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#98522E]">
            Direct Correspondence
          </p>
          <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#12263F]">
            Send an Academic or Institutional Inquiry
          </h3>
          <p className="mt-2 text-sm text-[#556272]">
            For Ph.D. guidance inquiries, conference keynote invitations, NAAC academic consulting,
            or publishing correspondence.
          </p>

          <AnimatePresence mode="wait">
            {status === 'success' && receipt ? (
              <motion.div
                key="contact-receipt"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: DURATION.base, ease: EASE_EDITORIAL }}
                role="status"
                className="mt-6 border border-[#12263F]/25 bg-[#FAFBFD] p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#98522E]" />
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-[#12263F]">
                      Inquiry Recorded Successfully
                    </h4>
                    <p className="mt-1.5 text-sm text-[#1A202C]/85">
                      Thank you, {receipt.fullName}. Your correspondence regarding{' '}
                      <span className="font-medium">&ldquo;{receipt.subject}&rdquo;</span> has been
                      logged by the server.
                    </p>
                    <p className="mt-3 font-mono text-xs text-[#98522E] tabular-nums">
                      Reference ID: {receipt.referenceId}
                    </p>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setReceipt(null);
                        setStatus('idle');
                      }}
                      className="mt-5 border border-[#12263F] px-4 py-2 text-xs font-medium text-[#12263F] hover:bg-[#12263F] hover:text-[#F4F6F9] transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: DURATION.fast }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <AnimatePresence>
                  {status === 'error' && errorMessage && (
                    <motion.div
                      variants={fadeDown}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      role="alert"
                      className="flex items-start gap-2.5 border border-[#9F2B2B]/30 bg-[#9F2B2B]/5 p-3.5 text-sm text-[#9F2B2B]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-medium uppercase tracking-wider text-[#1A202C]"
                    >
                      Full Name
                    </label>
                    <div className="relative mt-2">
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        required
                        maxLength={120}
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (fieldErrors.fullName) {
                            setFieldErrors({ ...fieldErrors, fullName: undefined });
                          }
                        }}
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        className="peer w-full border border-[#12263F]/20 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#1A202C] transition-colors duration-200 focus:border-[#98522E] focus:bg-white focus:outline-none"
                        placeholder="Dr. / Prof. / Ms. / Mr."
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left scale-x-0 bg-[#98522E] transition-transform duration-300 ease-out peer-focus:scale-x-100"
                      />
                    </div>
                    <AnimatePresence>
                      {fieldErrors.fullName && (
                        <motion.p
                          variants={fadeDown}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          className="mt-1.5 text-xs text-[#9F2B2B]"
                        >
                          {fieldErrors.fullName}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium uppercase tracking-wider text-[#1A202C]"
                    >
                      Email Address
                    </label>
                    <div className="relative mt-2">
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={160}
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (fieldErrors.email) {
                            setFieldErrors({ ...fieldErrors, email: undefined });
                          }
                        }}
                        aria-invalid={Boolean(fieldErrors.email)}
                        className="peer w-full border border-[#12263F]/20 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#1A202C] transition-colors duration-200 focus:border-[#98522E] focus:bg-white focus:outline-none"
                        placeholder="name@institution.edu"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left scale-x-0 bg-[#98522E] transition-transform duration-300 ease-out peer-focus:scale-x-100"
                      />
                    </div>
                    <AnimatePresence>
                      {fieldErrors.email && (
                        <motion.p
                          variants={fadeDown}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          className="mt-1.5 text-xs text-[#9F2B2B]"
                        >
                          {fieldErrors.email}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium uppercase tracking-wider text-[#1A202C]"
                  >
                    Subject
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      maxLength={180}
                      value={form.subject}
                      onChange={(e) => {
                        setForm({ ...form, subject: e.target.value });
                        if (fieldErrors.subject) {
                          setFieldErrors({ ...fieldErrors, subject: undefined });
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.subject)}
                      className="peer w-full border border-[#12263F]/20 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#1A202C] transition-colors duration-200 focus:border-[#98522E] focus:bg-white focus:outline-none"
                      placeholder="Research Collaboration / Keynote Invitation / Ph.D. Inquiry"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left scale-x-0 bg-[#98522E] transition-transform duration-300 ease-out peer-focus:scale-x-100"
                    />
                  </div>
                  <AnimatePresence>
                    {fieldErrors.subject && (
                      <motion.p
                        variants={fadeDown}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="mt-1.5 text-xs text-[#9F2B2B]"
                      >
                        {fieldErrors.subject}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium uppercase tracking-wider text-[#1A202C]"
                  >
                    Message
                  </label>
                  <div className="relative mt-2">
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      maxLength={3000}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (fieldErrors.message) {
                          setFieldErrors({ ...fieldErrors, message: undefined });
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.message)}
                      className="peer block w-full border border-[#12263F]/20 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#1A202C] transition-colors duration-200 focus:border-[#98522E] focus:bg-white focus:outline-none"
                      placeholder="Share details regarding your academic, administrative, or research inquiry..."
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left scale-x-0 bg-[#98522E] transition-transform duration-300 ease-out peer-focus:scale-x-100"
                    />
                  </div>
                  <AnimatePresence>
                    {fieldErrors.message && (
                      <motion.p
                        variants={fadeDown}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="mt-1.5 text-xs text-[#9F2B2B]"
                      >
                        {fieldErrors.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="pt-2">
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 bg-[#12263F] px-6 py-3 text-sm font-medium text-[#F4F6F9] hover:bg-[#98522E] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
