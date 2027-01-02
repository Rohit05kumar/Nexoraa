import React from 'react';
import { Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { EnquiryForm } from '../components/EnquiryForm';
import { buildWhatsAppLink } from '../lib/config';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { siteSettings } = useStore();
  const waHref = buildWhatsAppLink(
    `Hello ${siteSettings.brandName}, I have a question about starting a website project.`,
    siteSettings.whatsappNumber
  );

  return (
    <>
      <PageSEO
        title="Contact NEXORA"
        description="Get in touch with NEXORA to discuss your website redesign, business site, e-commerce store, or custom web application."
      />

      <section className="bg-[#070B14] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#E2B96F]">
                  Contact
                </p>
                <h1
                  className="font-editorial font-medium leading-[1.06] text-[#F3F6FB]"
                  style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)' }}
                >
                  Start a Direct Conversation
                </h1>
                <p className="text-base leading-relaxed text-[#A9B7CF]">
                  Have a question about scope, timelines, or adapting a template concept? Send a
                  brief message using the form or reach out through WhatsApp or email.
                </p>
              </div>

              <div className="space-y-6 border-t border-[#1F2D4A] pt-8 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-[#E2B96F] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#7687A6]">Email</p>
                    <a
                      href={`mailto:${siteSettings.contactEmail}`}
                      className="mt-1 inline-block text-[#F3F6FB] hover:text-[#E2B96F] transition-colors"
                    >
                      {siteSettings.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-[#E2B96F] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#7687A6]">Studio</p>
                    <p className="mt-1 text-[#F3F6FB]">{siteSettings.location}</p>
                  </div>
                </div>

                {waHref && (
                  <div className="flex items-start gap-3.5">
                    <MessageCircle className="h-4 w-4 text-[#E2B96F] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#7687A6]">WhatsApp</p>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-[#E2B96F] hover:text-[#F0D194] transition-colors"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#1F2D4A] bg-[#0C1220] p-6 sm:p-10">
                <h2 className="font-editorial text-3xl font-medium text-[#F3F6FB] mb-6">
                  Send a Message
                </h2>
                <EnquiryForm submitLabel="Send Message" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
