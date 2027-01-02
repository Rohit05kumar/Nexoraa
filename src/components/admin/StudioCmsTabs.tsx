import React, { useState, useEffect } from 'react';
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { FaqItem, ManagedService, PricingPackage, TestimonialItem } from '../../types';

const inputCls =
  'min-h-[42px] w-full rounded-lg border border-[#1E2A4A] bg-[#050814] px-3.5 py-2 text-sm text-[#F4F7FF] placeholder:text-[#5C6F94] focus:border-[#22D3EE] focus:outline-none';
const textAreaCls =
  'w-full rounded-lg border border-[#1E2A4A] bg-[#050814] px-3.5 py-2.5 text-sm text-[#F4F7FF] placeholder:text-[#5C6F94] focus:border-[#22D3EE] focus:outline-none';

function splitLines(raw: string): string[] {
  return raw
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

/* ---------------- SERVICES EDITOR ---------------- */
export const ServicesAdminTab: React.FC = () => {
  const { services, saveService } = useStore();
  const [editing, setEditing] = useState<ManagedService | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [title, setTitle] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [detailDesc, setDetailDesc] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [benefitsText, setBenefitsText] = useState('');
  const [processText, setProcessText] = useState('');
  const [demoPath, setDemoPath] = useState('');
  const [demoLabel, setDemoLabel] = useState('');
  const [isActive, setIsActive] = useState(true);

  const openEdit = (s: ManagedService) => {
    setEditing(s);
    setTitle(s.title);
    setShortDesc(s.shortDescription);
    setDetailDesc(s.detailedDescription);
    setFeaturesText(s.features.join('\n'));
    setBenefitsText((s.benefits || []).join('\n'));
    setProcessText((s.process || []).join('\n'));
    setDemoPath(s.demoPath);
    setDemoLabel(s.demoLabel);
    setIsActive(s.isActive);
    setMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setBusy(true);
    setMsg(null);
    const res = await saveService({
      id: editing.id,
      index: editing.index,
      title,
      shortDescription: shortDesc,
      detailedDescription: detailDesc,
      features: splitLines(featuresText),
      benefits: splitLines(benefitsText),
      process: splitLines(processText),
      visualKey: editing.visualKey,
      demoPath,
      demoLabel,
      sortOrder: editing.sortOrder,
      isActive,
    });
    setBusy(false);
    if (res.error) setMsg({ type: 'err', text: res.error });
    else {
      setMsg({ type: 'ok', text: `Saved "${title}".` });
      setEditing(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">Services Management</h2>
        <p className="text-xs text-[#9FB0CC] mt-1">
          Edit descriptions, key features, benefits, and workflow steps for all studio services.
        </p>
      </div>

      {msg && (
        <div
          className={`rounded-lg border px-4 py-3 text-xs ${
            msg.type === 'ok'
              ? 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#67E8F9]'
              : 'border-red-500/40 bg-red-950/35 text-red-200'
          }`}
        >
          {msg.text}
        </div>
      )}

      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[#8B5CF6]/50 bg-[#0B1022] p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#F4F7FF]">
              Edit Service {editing.index}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-[#9FB0CC] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Service title" required />
            <input className={inputCls} value={demoLabel} onChange={(e) => setDemoLabel(e.target.value)} placeholder="Button label" />
          </div>
          <input className={inputCls} value={demoPath} onChange={(e) => setDemoPath(e.target.value)} placeholder="Demo or link path (/templates/... or https://...)" />
          <textarea className={textAreaCls} rows={2} value={shortDesc} onChange={(e) => setShortDesc(e.target.value)} placeholder="Short summary" />
          <textarea className={textAreaCls} rows={3} value={detailDesc} onChange={(e) => setDetailDesc(e.target.value)} placeholder="Detailed description" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <label className="text-[11px] font-mono text-[#9FB0CC]">Features (1 per line)</label>
              <textarea className={textAreaCls} rows={4} value={featuresText} onChange={(e) => setFeaturesText(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono text-[#9FB0CC]">Benefits (1 per line)</label>
              <textarea className={textAreaCls} rows={4} value={benefitsText} onChange={(e) => setBenefitsText(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono text-[#9FB0CC]">Process (1 per line)</label>
              <textarea className={textAreaCls} rows={4} value={processText} onChange={(e) => setProcessText(e.target.value)} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs text-[#C7D3EA]">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
            <span>Visible on public website</span>
          </label>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg nx-accent-gradient px-6 text-xs font-medium text-white cursor-pointer disabled:opacity-60"
          >
            <Check className="h-4 w-4" />
            <span>{busy ? 'Saving...' : 'Save Service'}</span>
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {services.map((s) => (
          <div
            key={s.id}
            className="flex items-start justify-between gap-4 rounded-xl border border-[#1E2A4A] bg-[#0B1022] p-4"
          >
            <div className="space-y-1 min-w-0">
              <p className="font-mono text-[11px] text-[#22D3EE]">
                {s.index} · {s.isActive ? 'Active' : 'Hidden'}
              </p>
              <h3 className="text-sm font-medium text-[#F4F7FF] truncate">{s.title}</h3>
              <p className="text-xs text-[#9FB0CC] line-clamp-2">{s.shortDescription}</p>
            </div>
            <button
              type="button"
              onClick={() => openEdit(s)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1E2A4A] text-[#9FB0CC] hover:border-[#8B5CF6] hover:text-white cursor-pointer"
              aria-label={`Edit ${s.title}`}
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- PRICING EDITOR ---------------- */
export const PricingAdminTab: React.FC = () => {
  const { pricingPackages, savePricingPackage, deletePricingPackage } = useStore();
  const [editing, setEditing] = useState<PricingPackage | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [name, setName] = useState('');
  const [badge, setBadge] = useState('');
  const [priceLabel, setPriceLabel] = useState('');
  const [timelineLabel, setTimelineLabel] = useState('');
  const [scopeSummary, setScopeSummary] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [ctaLabel, setCtaLabel] = useState('Enquire Now');
  const [highlighted, setHighlighted] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [sortOrder, setSortOrder] = useState(1);

  const openNew = () => {
    setEditing(null);
    setName('');
    setBadge('Custom');
    setPriceLabel('Custom Quote');
    setTimelineLabel('Timeline TBD');
    setScopeSummary('');
    setFeaturesText('');
    setCtaLabel('Enquire Now');
    setHighlighted(false);
    setIsActive(true);
    setSortOrder(pricingPackages.length + 1);
    setFormOpen(true);
    setMsg(null);
  };

  const openEdit = (p: PricingPackage) => {
    setEditing(p);
    setName(p.name);
    setBadge(p.badge);
    setPriceLabel(p.priceLabel);
    setTimelineLabel(p.timelineLabel);
    setScopeSummary(p.scopeSummary);
    setFeaturesText(p.features.join('\n'));
    setCtaLabel(p.ctaLabel);
    setHighlighted(p.highlighted);
    setIsActive(p.isActive);
    setSortOrder(p.sortOrder);
    setFormOpen(true);
    setMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const res = await savePricingPackage({
      id: editing?.id || `pkg-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name,
      badge,
      priceLabel,
      timelineLabel,
      scopeSummary,
      features: splitLines(featuresText),
      ctaLabel,
      highlighted,
      sortOrder,
      isActive,
    });
    setBusy(false);
    if (res.error) setMsg({ type: 'err', text: res.error });
    else {
      setMsg({ type: 'ok', text: `Saved package "${name}".` });
      setFormOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">Pricing & Packages</h2>
          <p className="text-xs text-[#9FB0CC] mt-1">
            Configure package names, price labels, timelines, and feature lists live.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg nx-accent-gradient px-4 text-xs font-medium text-white cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Package</span>
        </button>
      </div>

      {msg && (
        <div className={`rounded-lg border px-4 py-3 text-xs ${msg.type === 'ok' ? 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#67E8F9]' : 'border-red-500/40 bg-red-950/35 text-red-200'}`}>
          {msg.text}
        </div>
      )}

      {formOpen && (
        <form onSubmit={handleSave} className="rounded-2xl border border-[#8B5CF6]/50 bg-[#0B1022] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#F4F7FF]">
              {editing ? `Edit ${editing.name}` : 'New Pricing Package'}
            </h3>
            <button type="button" onClick={() => setFormOpen(false)} className="text-[#9FB0CC] hover:text-white cursor-pointer">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Package name" required />
            <input className={inputCls} value={badge} onChange={(e) => setBadge(e.target.value)} placeholder="Badge label" />
            <input className={inputCls} value={priceLabel} onChange={(e) => setPriceLabel(e.target.value)} placeholder="Price display label (e.g., Custom Quote)" />
            <input className={inputCls} value={timelineLabel} onChange={(e) => setTimelineLabel(e.target.value)} placeholder="Timeline label" />
            <input className={inputCls} value={ctaLabel} onChange={(e) => setCtaLabel(e.target.value)} placeholder="CTA button text" />
            <input type="number" className={inputCls} value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value))} placeholder="Order" />
          </div>
          <textarea className={textAreaCls} rows={2} value={scopeSummary} onChange={(e) => setScopeSummary(e.target.value)} placeholder="Scope summary" />
          <div className="space-y-1">
            <label className="text-[11px] font-mono text-[#9FB0CC]">Features (1 per line)</label>
            <textarea className={textAreaCls} rows={4} value={featuresText} onChange={(e) => setFeaturesText(e.target.value)} />
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-[#C7D3EA]">
            <label className="flex items-center gap-2"><input type="checkbox" checked={highlighted} onChange={(e) => setHighlighted(e.target.checked)} />Highlight card</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />Visible on site</label>
          </div>
          <button type="submit" disabled={busy} className="inline-flex min-h-[42px] items-center gap-2 rounded-lg nx-accent-gradient px-6 text-xs font-medium text-white cursor-pointer disabled:opacity-60">
            <Check className="h-4 w-4" />
            <span>{busy ? 'Saving...' : 'Save Package'}</span>
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {pricingPackages.map((p) => (
          <div key={p.id} className="flex items-start justify-between gap-4 rounded-xl border border-[#1E2A4A] bg-[#0B1022] p-5">
            <div className="space-y-1">
              <p className="font-mono text-[11px] text-[#22D3EE]">{p.badge} · {p.isActive ? 'Active' : 'Hidden'}</p>
              <h3 className="font-display text-lg font-semibold text-[#F4F7FF]">{p.name}</h3>
              <p className="text-xs text-[#C7D3EA]">{p.priceLabel}</p>
              <p className="text-[11px] text-[#6F82A6]">{p.timelineLabel}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => openEdit(p)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] text-[#9FB0CC] hover:border-[#8B5CF6] hover:text-white cursor-pointer"><Pencil className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={async () => { const r = await deletePricingPackage(p.id); if (r.error) setMsg({ type: 'err', text: r.error }); }} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] text-red-400 hover:border-red-500/60 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- TESTIMONIALS EDITOR ---------------- */
export const TestimonialsAdminTab: React.FC = () => {
  const { testimonials, saveTestimonial, deleteTestimonial } = useStore();
  const [editing, setEditing] = useState<TestimonialItem | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [quote, setQuote] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [isPlaceholder, setIsPlaceholder] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const openNew = () => {
    setEditing(null); setQuote(''); setAuthorName(''); setAuthorRole(''); setIsPlaceholder(false); setIsActive(true); setFormOpen(true); setMsg(null);
  };
  const openEdit = (t: TestimonialItem) => {
    setEditing(t); setQuote(t.quote); setAuthorName(t.authorName); setAuthorRole(t.authorRole); setIsPlaceholder(t.isPlaceholder); setIsActive(t.isActive); setFormOpen(true); setMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await saveTestimonial({
      id: editing?.id || `testi-${Date.now()}`,
      quote,
      authorName,
      authorRole,
      isPlaceholder,
      sortOrder: editing?.sortOrder || testimonials.length + 1,
      isActive,
    });
    setBusy(false);
    if (res.error) setMsg({ type: 'err', text: res.error });
    else { setMsg({ type: 'ok', text: 'Saved testimonial.' }); setFormOpen(false); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">Testimonials</h2>
          <p className="text-xs text-[#9FB0CC] mt-1">Replace editable placeholders with verified client feedback or hide them anytime.</p>
        </div>
        <button type="button" onClick={openNew} className="inline-flex min-h-[40px] items-center gap-2 rounded-lg nx-accent-gradient px-4 text-xs font-medium text-white cursor-pointer">
          <Plus className="h-4 w-4" /><span>Add Entry</span>
        </button>
      </div>

      {msg && <div className={`rounded-lg border px-4 py-3 text-xs ${msg.type === 'ok' ? 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#67E8F9]' : 'border-red-500/40 bg-red-950/35 text-red-200'}`}>{msg.text}</div>}

      {formOpen && (
        <form onSubmit={handleSave} className="rounded-2xl border border-[#8B5CF6]/50 bg-[#0B1022] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#F4F7FF]">{editing ? 'Edit Testimonial' : 'New Testimonial'}</h3>
            <button type="button" onClick={() => setFormOpen(false)} className="text-[#9FB0CC] hover:text-white cursor-pointer"><X className="h-4 w-4" /></button>
          </div>
          <textarea className={textAreaCls} rows={3} value={quote} onChange={(e) => setQuote(e.target.value)} placeholder="Verified quote..." required />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input className={inputCls} value={authorName} onChange={(e) => setAuthorName(e.target.value)} placeholder="Client / Author Name" required />
            <input className={inputCls} value={authorRole} onChange={(e) => setAuthorRole(e.target.value)} placeholder="Role / Company" />
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-[#C7D3EA]">
            <label className="flex items-center gap-2"><input type="checkbox" checked={isPlaceholder} onChange={(e) => setIsPlaceholder(e.target.checked)} />Mark as Editable Placeholder</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />Visible on site</label>
          </div>
          <button type="submit" disabled={busy} className="inline-flex min-h-[42px] items-center gap-2 rounded-lg nx-accent-gradient px-6 text-xs font-medium text-white cursor-pointer"><Check className="h-4 w-4" /><span>{busy ? 'Saving...' : 'Save'}</span></button>
        </form>
      )}

      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="flex items-start justify-between gap-4 rounded-xl border border-[#1E2A4A] bg-[#0B1022] p-4">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase text-[#22D3EE]">{t.isPlaceholder ? 'Placeholder' : 'Verified'} · {t.isActive ? 'Active' : 'Hidden'}</p>
              <p className="text-sm text-[#C7D3EA]">“{t.quote}”</p>
              <p className="text-xs text-[#6F82A6]">{t.authorName} — {t.authorRole}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button type="button" onClick={() => openEdit(t)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] text-[#9FB0CC] hover:border-[#8B5CF6] cursor-pointer"><Pencil className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={async () => { const r = await deleteTestimonial(t.id); if (r.error) setMsg({ type: 'err', text: r.error }); }} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] text-red-400 hover:border-red-500/60 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- FAQS EDITOR ---------------- */
export const FaqsAdminTab: React.FC = () => {
  const { faqs, saveFaq, deleteFaq } = useStore();
  const [editing, setEditing] = useState<FaqItem | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const openNew = () => {
    setEditing(null); setQuestion(''); setAnswer(''); setIsActive(true); setFormOpen(true); setMsg(null);
  };
  const openEdit = (f: FaqItem) => {
    setEditing(f); setQuestion(f.question); setAnswer(f.answer); setIsActive(f.isActive); setFormOpen(true); setMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await saveFaq({
      id: editing?.id || `faq-${Date.now()}`,
      question,
      answer,
      sortOrder: editing?.sortOrder || faqs.length + 1,
      isActive,
    });
    setBusy(false);
    if (res.error) setMsg({ type: 'err', text: res.error });
    else { setMsg({ type: 'ok', text: 'Saved FAQ.' }); setFormOpen(false); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">FAQs</h2>
          <p className="text-xs text-[#9FB0CC] mt-1">Manage common questions displayed on the Homepage and Pricing page.</p>
        </div>
        <button type="button" onClick={openNew} className="inline-flex min-h-[40px] items-center gap-2 rounded-lg nx-accent-gradient px-4 text-xs font-medium text-white cursor-pointer">
          <Plus className="h-4 w-4" /><span>Add FAQ</span>
        </button>
      </div>

      {msg && <div className={`rounded-lg border px-4 py-3 text-xs ${msg.type === 'ok' ? 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#67E8F9]' : 'border-red-500/40 bg-red-950/35 text-red-200'}`}>{msg.text}</div>}

      {formOpen && (
        <form onSubmit={handleSave} className="rounded-2xl border border-[#8B5CF6]/50 bg-[#0B1022] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#F4F7FF]">{editing ? 'Edit FAQ' : 'New FAQ'}</h3>
            <button type="button" onClick={() => setFormOpen(false)} className="text-[#9FB0CC] hover:text-white cursor-pointer"><X className="h-4 w-4" /></button>
          </div>
          <input className={inputCls} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Question" required />
          <textarea className={textAreaCls} rows={3} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Answer" required />
          <label className="flex items-center gap-2 text-xs text-[#C7D3EA]"><input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />Visible on site</label>
          <button type="submit" disabled={busy} className="inline-flex min-h-[42px] items-center gap-2 rounded-lg nx-accent-gradient px-6 text-xs font-medium text-white cursor-pointer"><Check className="h-4 w-4" /><span>{busy ? 'Saving...' : 'Save FAQ'}</span></button>
        </form>
      )}

      <div className="space-y-3">
        {faqs.map((f) => (
          <div key={f.id} className="flex items-start justify-between gap-4 rounded-xl border border-[#1E2A4A] bg-[#0B1022] p-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#F4F7FF]">{f.question}</p>
              <p className="text-xs text-[#9FB0CC]">{f.answer}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button type="button" onClick={() => openEdit(f)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] text-[#9FB0CC] hover:border-[#8B5CF6] cursor-pointer"><Pencil className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={async () => { const r = await deleteFaq(f.id); if (r.error) setMsg({ type: 'err', text: r.error }); }} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] text-red-400 hover:border-red-500/60 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- HOMEPAGE CONTENT EDITOR ---------------- */
export const HomepageAdminTab: React.FC = () => {
  const { homeContent, saveHomeContent } = useStore();
  const [form, setForm] = useState(homeContent);
  const [capsText, setCapsText] = useState(homeContent.capabilityHighlights.join('\n'));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setForm(homeContent);
    setCapsText(homeContent.capabilityHighlights.join('\n'));
  }, [homeContent]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const res = await saveHomeContent({
      heroEyebrow: form.heroEyebrow,
      heroHeadline: form.heroHeadline,
      heroHeadlineAccent: form.heroHeadlineAccent,
      heroSubheadline: form.heroSubheadline,
      heroPrimaryCta: form.heroPrimaryCta,
      heroSecondaryCta: form.heroSecondaryCta,
      capabilityHighlights: splitLines(capsText),
      introEyebrow: form.introEyebrow,
      introTitle: form.introTitle,
      introDescription: form.introDescription,
      finalCtaTitle: form.finalCtaTitle,
      finalCtaDescription: form.finalCtaDescription,
      finalCtaButton: form.finalCtaButton,
    });
    setBusy(false);
    if (res.error) setMsg({ type: 'err', text: res.error });
    else setMsg({ type: 'ok', text: 'Homepage content saved.' });
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-6 sm:p-8">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">Homepage Content</h2>
        <p className="text-xs text-[#9FB0CC] mt-1">Customize the Hero headline, highlights, studio intro, and final CTA copy.</p>
      </div>

      {msg && <div className={`rounded-lg border px-4 py-3 text-xs ${msg.type === 'ok' ? 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#67E8F9]' : 'border-red-500/40 bg-red-950/35 text-red-200'}`}>{msg.text}</div>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Hero Eyebrow</label><input className={inputCls} value={form.heroEyebrow} onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })} /></div>
        <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Hero Primary Headline</label><input className={inputCls} value={form.heroHeadline} onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })} required /></div>
        <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Hero Gradient Accent Line</label><input className={inputCls} value={form.heroHeadlineAccent} onChange={(e) => setForm({ ...form, heroHeadlineAccent: e.target.value })} /></div>
        <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Primary CTA Label</label><input className={inputCls} value={form.heroPrimaryCta} onChange={(e) => setForm({ ...form, heroPrimaryCta: e.target.value })} /></div>
        <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Secondary CTA Label</label><input className={inputCls} value={form.heroSecondaryCta} onChange={(e) => setForm({ ...form, heroSecondaryCta: e.target.value })} /></div>
      </div>

      <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Hero Subheadline</label><textarea className={textAreaCls} rows={3} value={form.heroSubheadline} onChange={(e) => setForm({ ...form, heroSubheadline: e.target.value })} /></div>
      <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Capability Highlights (1 per line)</label><textarea className={textAreaCls} rows={3} value={capsText} onChange={(e) => setCapsText(e.target.value)} /></div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2 border-t border-[#1E2A4A]">
        <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Intro Eyebrow</label><input className={inputCls} value={form.introEyebrow} onChange={(e) => setForm({ ...form, introEyebrow: e.target.value })} /></div>
        <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Intro Title</label><input className={inputCls} value={form.introTitle} onChange={(e) => setForm({ ...form, introTitle: e.target.value })} /></div>
      </div>
      <textarea className={textAreaCls} rows={3} value={form.introDescription} onChange={(e) => setForm({ ...form, introDescription: e.target.value })} placeholder="Studio intro paragraph" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2 border-t border-[#1E2A4A]">
        <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Final CTA Title</label><input className={inputCls} value={form.finalCtaTitle} onChange={(e) => setForm({ ...form, finalCtaTitle: e.target.value })} /></div>
        <div className="space-y-1"><label className="text-[11px] font-mono text-[#9FB0CC]">Final CTA Button</label><input className={inputCls} value={form.finalCtaButton} onChange={(e) => setForm({ ...form, finalCtaButton: e.target.value })} /></div>
      </div>
      <textarea className={textAreaCls} rows={2} value={form.finalCtaDescription} onChange={(e) => setForm({ ...form, finalCtaDescription: e.target.value })} placeholder="Final CTA subtitle" />

      <button type="submit" disabled={busy} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg nx-accent-gradient px-7 text-sm font-medium text-white cursor-pointer disabled:opacity-60">
        <Check className="h-4 w-4" />
        <span>{busy ? 'Saving...' : 'Save Homepage Content'}</span>
      </button>
    </form>
  );
};
