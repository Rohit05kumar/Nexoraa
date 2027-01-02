import React, { useState, useEffect, useRef } from 'react';
import { Check, AlertCircle, MessageCircle, ArrowRight } from 'lucide-react';
import { BudgetRange } from '../types';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppLink } from '../lib/config';

const BUDGET_OPTIONS: BudgetRange[] = [
  'Under ₹2,000',
  '₹2,000–₹5,000',
  '₹5,000–₹10,000',
  '₹10,000–₹20,000',
  '₹20,000+',
  'Custom / To Be Discussed',
];

const TIMELINE_OPTIONS = [
  'As soon as possible (1–2 weeks)',
  'Standard (3–4 weeks)',
  'Flexible (1–2 months)',
  'Long-term / Phased Build',
  'Exploring / Not Decided',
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
  const { templates, services, submitEnquiry, siteSettings } = useStore();
  const activeServices = services.filter((s) => s.isActive);

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [websiteType, setWebsiteType] = useState(
    initialService || activeServices[0]?.title || 'Professional Website Development'
  );
  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate);
  const [budget, setBudget] = useState<BudgetRange>('Custom / To Be Discussed');
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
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

    if (honeypot.trim().length > 0) {
      setSubmittedRecord({ name: fullName.trim() || 'Guest', whatsappText: '' });
      return;
    }

    if (Date.now() - lastSubmitTime.current < 15000) {
      setSubmitError('Please wait a few seconds before submitting another enquiry.');
      return;
    }

    if (!validate()) return;

    const payloadHash = `${email.trim().toLowerCase()}|${projectDescription.trim().toLowerCase()}`;
    if (lastSubmitHash.current === payloadHash) {
      setSubmitError('This enquiry has already been submitted. Update details to send a new one.');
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
      timeline,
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
      `Hello ${siteSettings.brandName}, I submitted a project enquiry:`,
      `Name: ${fullName.trim()}`,
      businessName.trim() ? `Business: ${businessName.trim()}` : '',
      `Project Type: ${websiteType}`,
      selectedTemplate ? `Template: ${selectedTemplate}` : '',
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      `Brief: ${projectDescription.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedRecord({ name: fullName.trim(), whatsappText });
  };

  if (submittedRecord) {
    const waHref = buildWhatsAppLink(submittedRecord.whatsappText, siteSettings.whatsappNumber);
    return (
      <div className="rounded-3xl border border-[#22D3EE]/40 bg-[#0B1022] p-8 sm:p-10 space-y-6">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#22D3EE]/15 text-[#22D3EE]">
          <Check className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F7FF]">
            Enquiry Received, {submittedRecord.name}.
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#9FB0CC]">
            Your brief has been securely stored in our system. We will review your scope and
            timeline and reply promptly. You can also share a direct copy via WhatsApp.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {waHref && (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl nx-accent-gradient px-6 text-sm font-medium text-white hover:brightness-110 transition-all"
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
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#2B3B64] px-6 text-sm text-[#F4F7FF] hover:border-[#8B5CF6] transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'min-h-[46px] w-full rounded-xl border bg-[#050814] px-4 py-2.5 text-sm text-[#F4F7FF] placeholder:text-[#5C6F94] transition-colors focus:border-[#22D3EE] focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-950/35 p-4 text-xs text-red-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{submitError}</p>
        </div>
      )}

      {/* Spam honeypot */}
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
          <label htmlFor="enq-fullname" className="block text-xs font-medium text-[#C7D3EA]">
            Full Name <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            id="enq-fullname"
            type="text"
            required
            maxLength={120}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={`${inputBase} ${errors.fullName ? 'border-red-500/70' : 'border-[#1E2A4A]'}`}
          />
          {errors.fullName && <p className="text-xs text-red-400">{errors.fullName}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enq-business" className="block text-xs font-medium text-[#C7D3EA]">
            Business Name
          </label>
          <input
            id="enq-business"
            type="text"
            maxLength={140}
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Company or brand name"
            className={`${inputBase} border-[#1E2A4A]`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="enq-email" className="block text-xs font-medium text-[#C7D3EA]">
            Email Address <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            id="enq-email"
            type="email"
            required
            maxLength={180}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={`${inputBase} ${errors.email ? 'border-red-500/70' : 'border-[#1E2A4A]'}`}
          />
          {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enq-whatsapp" className="block text-xs font-medium text-[#C7D3EA]">
            WhatsApp / Phone <span className="text-[#6F82A6] font-normal">(Optional)</span>
          </label>
          <input
            id="enq-whatsapp"
            type="tel"
            maxLength={30}
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={`${inputBase} ${errors.whatsappNumber ? 'border-red-500/70' : 'border-[#1E2A4A]'}`}
          />
          {errors.whatsappNumber && <p className="text-xs text-red-400">{errors.whatsappNumber}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="enq-type" className="block text-xs font-medium text-[#C7D3EA]">
            Project Type
          </label>
          <select
            id="enq-type"
            value={websiteType}
            onChange={(e) => setWebsiteType(e.target.value)}
            className={`${inputBase} border-[#1E2A4A]`}
          >
            {activeServices.map((s) => (
              <option key={s.id} value={s.title} className="bg-[#0B1022] text-[#F4F7FF]">
                {s.title}
              </option>
            ))}
            {initialService && !activeServices.some((s) => s.title === initialService) && (
              <option value={initialService} className="bg-[#0B1022] text-[#F4F7FF]">
                {initialService}
              </option>
            )}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enq-timeline" className="block text-xs font-medium text-[#C7D3EA]">
            Expected Timeline
          </label>
          <select
            id="enq-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={`${inputBase} border-[#1E2A4A]`}
          >
            {TIMELINE_OPTIONS.map((t) => (
              <option key={t} value={t} className="bg-[#0B1022] text-[#F4F7FF]">
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="enq-template" className="block text-xs font-medium text-[#C7D3EA]">
          Selected Template <span className="text-[#6F82A6] font-normal">(Optional)</span>
        </label>
        <select
          id="enq-template"
          value={selectedTemplate}
          onChange={(e) => setSelectedTemplate(e.target.value)}
          className={`${inputBase} border-[#1E2A4A]`}
        >
          <option value="" className="bg-[#0B1022] text-[#F4F7FF]">
            Custom Design (No Template)
          </option>
          {templates
            .filter((t) => t.isActive)
            .map((t) => (
              <option key={t.id} value={t.name} className="bg-[#0B1022] text-[#F4F7FF]">
                {t.name} — {t.subCategory}
              </option>
            ))}
        </select>
      </div>

      <div className="space-y-2">
        <span className="block text-xs font-medium text-[#C7D3EA]">Estimated Budget</span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {BUDGET_OPTIONS.map((option) => {
            const active = budget === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setBudget(option)}
                aria-pressed={active}
                className={`min-h-[42px] rounded-xl px-3 py-2 text-xs font-mono tabular-nums transition-all cursor-pointer ${
                  active
                    ? 'nx-accent-gradient text-white font-medium'
                    : 'border border-[#1E2A4A] bg-[#050814] text-[#9FB0CC] hover:border-[#8B5CF6] hover:text-[#F4F7FF]'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="enq-desc" className="block text-xs font-medium text-[#C7D3EA]">
          Project Description <span className="text-[#22D3EE]">*</span>
        </label>
        <textarea
          id="enq-desc"
          rows={5}
          required
          maxLength={2500}
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Describe your product goals, key pages or features, target users, and any integrations you need..."
          className={`w-full rounded-xl border bg-[#050814] px-4 py-3 text-sm text-[#F4F7FF] placeholder:text-[#5C6F94] transition-colors focus:border-[#22D3EE] focus:outline-none ${
            errors.projectDescription ? 'border-red-500/70' : 'border-[#1E2A4A]'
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
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl nx-accent-gradient px-8 text-sm font-medium text-white shadow-[0_0_24px_rgba(59,130,246,0.25)] hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
        >
          <span>{submitting ? 'Submitting Enquiry...' : submitLabel}</span>
          {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>

        <a
          href={
            buildWhatsAppLink(
              `Hello ${siteSettings.brandName}, I would like to discuss ${websiteType}${
                selectedTemplate ? ` (based on ${selectedTemplate})` : ''
              }.`,
              siteSettings.whatsappNumber
            ) || '#'
          }
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#2B3B64] px-6 text-sm text-[#F4F7FF] hover:border-[#22D3EE] transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </form>
  );
};
