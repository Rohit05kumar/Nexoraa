import React, { useState, useEffect, useRef } from 'react';
import { Check, AlertCircle, MessageCircle, ArrowRight } from 'lucide-react';
import { BudgetRange } from '../types';
import { SERVICES_DATA } from '../data/servicesData';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppLink } from '../lib/config';

const BUDGET_OPTIONS: BudgetRange[] = [
  'Under ₹2,000',
  '₹2,000–₹5,000',
  '₹5,000–₹10,000',
  '₹10,000–₹20,000',
  '₹20,000+',
];

interface EnquiryFormProps {
  initialService?: string;
  initialTemplate?: string;
  submitLabel?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  initialService = '',
  initialTemplate = '',
  submitLabel = 'Submit Project Enquiry',
}) => {
  const { templates, submitEnquiry, siteSettings } = useStore();
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [websiteType, setWebsiteType] = useState(initialService || SERVICES_DATA[0].title);
  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate);
  const [budget, setBudget] = useState<BudgetRange>('₹5,000–₹10,000');
  const [projectDescription, setProjectDescription] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    whatsappText: string;
  } | null>(null);

  const [honeypot, setHoneypot] = useState('');
  const lastSubmitHash = useRef<string>('');
  const lastSubmitTime = useRef<number>(0);

  useEffect(() => {
    if (initialService) setWebsiteType(initialService);
  }, [initialService]);

  useEffect(() => {
    if (initialTemplate) setSelectedTemplate(initialTemplate);
  }, [initialTemplate]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (whatsappNumber.trim() && whatsappNumber.replace(/[^\d]/g, '').length < 7) {
      next.whatsappNumber = 'Please enter a valid phone or WhatsApp number.';
    }
    if (projectDescription.trim().length < 10) {
      next.projectDescription = 'Please share a brief overview (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (submitting) return;

    // Silent honeypot trap: bots populate hidden fields; skip Firestore write
    if (honeypot.trim().length > 0) {
      setSubmittedRecord({ name: fullName.trim() || 'Guest', whatsappText: '' });
      return;
    }

    // Cooldown guard against rapid repeated submissions
    if (Date.now() - lastSubmitTime.current < 15000) {
      setSubmitError('Please wait a few seconds before submitting another enquiry.');
      return;
    }

    if (!validate()) return;

    // Prevent accidental duplicate submission of identical payload in same session
    const payloadHash = `${email.trim().toLowerCase()}|${projectDescription.trim().toLowerCase()}`;
    if (lastSubmitHash.current === payloadHash) {
      setSubmitError('This enquiry has already been submitted. Update the details to send a new request.');
      return;
    }

    setSubmitting(true);
    const res = await submitEnquiry({
      fullName: fullName.trim(),
      businessName: businessName.trim(),
      email: email.trim(),
      whatsappNumber: whatsappNumber.trim(),
      websiteType,
      selectedTemplate,
      budget,
      projectDescription: projectDescription.trim(),
    });
    setSubmitting(false);

    if (res.error) {
      setSubmitError(`Could not save enquiry: ${res.error}`);
      return;
    }

    lastSubmitHash.current = payloadHash;
    lastSubmitTime.current = Date.now();
    const whatsappText = [
      `Hello NEXORA, I submitted a project enquiry:`,
      `Name: ${fullName.trim()}`,
      businessName.trim() ? `Business: ${businessName.trim()}` : '',
      `Service: ${websiteType}`,
      selectedTemplate ? `Template: ${selectedTemplate}` : '',
      `Budget: ${budget}`,
      `Brief: ${projectDescription.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedRecord({
      name: fullName.trim(),
      whatsappText,
    });
  };

  if (submittedRecord) {
    const waHref = buildWhatsAppLink(submittedRecord.whatsappText, siteSettings.whatsappNumber);
    return (
      <div className="rounded-xl border border-[#E2B96F]/40 bg-[#101728] p-8 sm:p-10 space-y-6">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E2B96F]/15 text-[#E2B96F]">
          <Check className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[#F3F6FB]">
            Enquiry Received, {submittedRecord.name}.
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#A9B7CF]">
            Your project brief has been saved securely in our system. We will review your
            requirements and follow up shortly. You can also send a copy directly via WhatsApp.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {waHref && (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#E2B96F] px-6 text-sm font-medium text-[#070B14] hover:bg-[#F0D194] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Copy on WhatsApp</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setSubmittedRecord(null);
              setProjectDescription('');
              setFullName('');
              setBusinessName('');
              setEmail('');
              setWhatsappNumber('');
            }}
            className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#293A5E] px-6 text-sm text-[#F3F6FB] hover:border-[#E2B96F] hover:text-[#E2B96F] transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'min-h-[46px] w-full rounded-md border bg-[#070B14] px-4 py-2.5 text-sm text-[#F3F6FB] placeholder:text-[#6E685F] transition-colors focus:border-[#E2B96F] focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-500/40 bg-red-950/30 p-4 text-xs text-red-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{submitError}</p>
        </div>
      )}

      {/* Hidden honeypot field to deter automated spam bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enq-website-hp">Leave this field empty</label>
        <input
          id="enq-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="enq-fullname" className="block text-xs font-medium text-[#D6CFC5]">
            Full Name <span className="text-[#E2B96F]">*</span>
          </label>
          <input
            id="enq-fullname"
            type="text"
            required
            maxLength={120}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={`${inputBase} ${errors.fullName ? 'border-red-500/70' : 'border-[#1F2D4A]'}`}
          />
          {errors.fullName && <p className="text-xs text-red-400">{errors.fullName}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enq-business" className="block text-xs font-medium text-[#D6CFC5]">
            Business Name
          </label>
          <input
            id="enq-business"
            type="text"
            maxLength={140}
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Company or brand name"
            className={`${inputBase} border-[#1F2D4A]`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="enq-email" className="block text-xs font-medium text-[#D6CFC5]">
            Email Address <span className="text-[#E2B96F]">*</span>
          </label>
          <input
            id="enq-email"
            type="email"
            required
            maxLength={180}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={`${inputBase} ${errors.email ? 'border-red-500/70' : 'border-[#1F2D4A]'}`}
          />
          {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enq-whatsapp" className="block text-xs font-medium text-[#D6CFC5]">
            WhatsApp Number
          </label>
          <input
            id="enq-whatsapp"
            type="tel"
            maxLength={30}
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={`${inputBase} ${errors.whatsappNumber ? 'border-red-500/70' : 'border-[#1F2D4A]'}`}
          />
          {errors.whatsappNumber && <p className="text-xs text-red-400">{errors.whatsappNumber}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="enq-type" className="block text-xs font-medium text-[#D6CFC5]">
            Website Type
          </label>
          <select
            id="enq-type"
            value={websiteType}
            onChange={(e) => setWebsiteType(e.target.value)}
            className={`${inputBase} border-[#1F2D4A]`}
          >
            {SERVICES_DATA.map((s) => (
              <option key={s.id} value={s.title} className="bg-[#101728] text-[#F3F6FB]">
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enq-template" className="block text-xs font-medium text-[#D6CFC5]">
            Selected Template <span className="text-[#7687A6] font-normal">(Optional)</span>
          </label>
          <select
            id="enq-template"
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
            className={`${inputBase} border-[#1F2D4A]`}
          >
            <option value="" className="bg-[#101728] text-[#F3F6FB]">
              Custom Design (No Template)
            </option>
            {templates
              .filter((t) => t.isActive)
              .map((t) => (
                <option key={t.id} value={t.name} className="bg-[#101728] text-[#F3F6FB]">
                  {t.name} — {t.subCategory}
                </option>
              ))}
            {initialTemplate &&
              !templates.some((t) => t.name === initialTemplate) && (
                <option value={initialTemplate} className="bg-[#101728] text-[#F3F6FB]">
                  {initialTemplate}
                </option>
              )}
          </select>
        </div>
      </div>

      {/* Budget selector */}
      <div className="space-y-2">
        <span className="block text-xs font-medium text-[#D6CFC5]">Approximate Budget</span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {BUDGET_OPTIONS.map((option) => {
            const active = budget === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setBudget(option)}
                aria-pressed={active}
                className={`min-h-[42px] rounded-md px-3 py-2 text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#E2B96F] text-[#070B14] font-medium'
                    : 'border border-[#1F2D4A] bg-[#070B14] text-[#A9B7CF] hover:border-[#3E3E48] hover:text-[#F3F6FB]'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="enq-desc" className="block text-xs font-medium text-[#D6CFC5]">
          Project Description <span className="text-[#E2B96F]">*</span>
        </label>
        <textarea
          id="enq-desc"
          rows={5}
          required
          maxLength={2500}
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Tell us about your business, pages you need, goals, or any timeline expectations..."
          className={`w-full rounded-md border bg-[#070B14] px-4 py-3 text-sm text-[#F3F6FB] placeholder:text-[#6E685F] transition-colors focus:border-[#E2B96F] focus:outline-none ${
            errors.projectDescription ? 'border-red-500/70' : 'border-[#1F2D4A]'
          }`}
        />
        {errors.projectDescription && (
          <p className="text-xs text-red-400">{errors.projectDescription}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#E2B96F] px-8 text-sm font-medium text-[#070B14] hover:bg-[#F0D194] disabled:opacity-60 transition-colors cursor-pointer"
        >
          <span>{submitting ? 'Submitting Enquiry...' : submitLabel}</span>
          {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>

        <a
          href={
            buildWhatsAppLink(
              `Hello ${siteSettings.brandName}, I would like a quote for ${websiteType}${
                selectedTemplate ? ` (based on ${selectedTemplate})` : ''
              }.`,
              siteSettings.whatsappNumber
            ) || '#'
          }
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#293A5E] px-6 text-sm text-[#F3F6FB] hover:border-[#E2B96F] hover:text-[#E2B96F] transition-colors"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enquire via WhatsApp</span>
        </a>
      </div>
    </form>
  );
};
