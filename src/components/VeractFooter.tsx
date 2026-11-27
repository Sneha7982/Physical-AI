import { Linkedin, Youtube, MessageCircle, Instagram } from 'lucide-react';
import { VERACT_LINKS } from '../data/physicalAiContent';

const COMPANY_LINKS = [
  { label: 'Agentic AI', href: VERACT_LINKS.agenticAi, external: true },
  { label: 'Physical AI', href: '#top', external: false },
  { label: 'Services', href: VERACT_LINKS.services, external: true },
  { label: 'Case Studies', href: VERACT_LINKS.caseStudies, external: true },
  { label: 'Contact Us', href: VERACT_LINKS.contactUs, external: true },
] as const;

const SERVICES_LIST = [
  'Digital Transformation',
  'Development Services',
  'Internet of things - IoT',
  'Machine Vision',
  'Infrared Thermography',
  'Workflow Automation',
  'Agentic AI',
  'Custom Mobile Application',
  'Custom Web Application',
] as const;

const SOCIAL_LINKS = [
  { label: 'Veract on LinkedIn', href: VERACT_LINKS.linkedin, Icon: Linkedin },
  { label: 'Veract on YouTube', href: VERACT_LINKS.youtube, Icon: Youtube },
  { label: 'Veract on WhatsApp', href: VERACT_LINKS.whatsapp, Icon: MessageCircle },
  { label: 'Veract on Instagram', href: VERACT_LINKS.instagram, Icon: Instagram },
] as const;

export function VeractFooter() {
  return (
    <footer className="bg-[#080808] text-white pt-6 pb-12 px-5 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1240px] rounded-[32px] bg-[#0B0C11] border border-white/[0.07] px-7 py-12 sm:px-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Veract Wordmark, Description & Social Icons */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <a
                href={VERACT_LINKS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-display text-[32px] font-bold tracking-tight leading-none mb-5"
              >
                <span className="text-white">ver</span>
                <span className="text-[#4285F4]">act</span>
              </a>
              <p className="text-sm sm:text-[15px] leading-[1.7] text-white/62 max-w-[36ch]">
                At Veract, we empower digital transformation through custom software—crafting
                innovative web, mobile, and AI solutions that drive measurable business success.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#0B0C11] hover:bg-[#4285F4] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4]"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Columns: Company, Services, Contact Us & Location */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10">
            {/* Top Row */}
            <div>
              <h3 className="font-display text-base font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2.5 text-sm text-white/65">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-white mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-white/58">
                {SERVICES_LIST.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </div>

            {/* Bottom Row */}
            <div className="pt-4 border-t border-white/8">
              <h3 className="font-display text-base font-semibold text-white mb-3">Contact Us</h3>
              <div className="flex flex-col gap-2 text-sm text-white/65">
                <a href={VERACT_LINKS.phonePrimary} className="hover:text-white transition-colors">
                  +91 97899 91565
                </a>
                <a href={VERACT_LINKS.phoneSecondary} className="hover:text-white transition-colors">
                  +91 99628 37650
                </a>
                <a href={VERACT_LINKS.email} className="hover:text-white transition-colors">
                  info@veract.io
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-white/8">
              <h3 className="font-display text-base font-semibold text-white mb-3">Location</h3>
              <a
                href={VERACT_LINKS.locationMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm leading-relaxed text-white/65 hover:text-white transition-colors block max-w-[30ch]"
              >
                37, Aspace, Brindavan Street, Srinivasa Nagar, Madipakkam, Chennai - 600 091
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Centered Copyright */}
      <div className="mt-8 text-center text-xs text-white/48 space-y-1">
        <p>© 2025 — Veract Consultancy Pvt. Ltd.</p>
        <p>All Rights reserved</p>
      </div>
    </footer>
  );
}
