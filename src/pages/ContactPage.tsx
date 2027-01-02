import React from 'react';
import { Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { EnquiryForm } from '../components/EnquiryForm';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppLink } from '../lib/config';

export const ContactPage: React.FC = () => {
  const { siteSettings } = useStore();
  const waHref = buildWhatsAppLink(
    `Hello ${siteSettings.brandName}, I would like to connect regarding a project.`,
    siteSettings.whatsappNumber
  );

  return (
    <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-14 sm:py-20">
      <PageSEO
        title="Contact Studio"
        description="Get in touch with NEXORA for websites, web applications, mobile apps, e-commerce, and AI integration enquiries."
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
              Contact
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.02em] text-[#F4F7FF]">
              Let’s build something{' '}
              <span className="nx-gradient-text">extraordinary.</span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#9FB0CC]">
              Use the direct enquiry form or reach out through email or WhatsApp.
            </p>
          </div>

          <div className="space-y-4 rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-6 text-sm text-[#9FB0CC]">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#8B5CF6] shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${siteSettings.contactEmail}`}
                className="hover:text-[#F4F7FF] transition-colors truncate"
              >
                {siteSettings.contactEmail}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
              <span>{siteSettings.location}</span>
            </div>
            {waHref && (
              <div className="pt-2 border-t border-[#1E2A4A]">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#22D3EE] hover:text-[#67E8F9] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Direct WhatsApp Message</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-[#1E2A4A] bg-[#0B1022] p-6 sm:p-10">
          <EnquiryForm submitLabel="Send Message" />
        </div>
      </div>
    </div>
  );
};
