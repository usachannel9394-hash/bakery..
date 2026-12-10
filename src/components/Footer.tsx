import { BUSINESS_INFO, type PageId } from '../data/catalog';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact Us' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#245C40] text-[#FFF8E9] border-t border-[#D4A85F]/25">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-2xl font-semibold text-[#FFF8E9] tracking-tight"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#FFF8E9]/85 max-w-sm">
              {BUSINESS_INFO.tagline} Chemical-free Indian organic skincare formulated in Jaipur
              since {BUSINESS_INFO.established} with aloe vera, turmeric, rose water, neem, and
              sandalwood.
            </p>
            <p className="mt-5 text-xs text-[#D4A85F]">
              Jaipur, Rajasthan, India · Est. {BUSINESS_INFO.established}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-base font-medium text-[#D4A85F]">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-[#FFF8E9]/85 hover:text-[#D4A85F] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-base font-medium text-[#D4A85F]">
              Jaipur Studio & Contact
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm text-[#FFF8E9]/85">
              <div>
                <dt className="sr-only">Address</dt>
                <dd>{BUSINESS_INFO.address}</dd>
              </div>
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="hover:text-[#D4A85F] transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Phone</dt>
                <dd className="tabular-nums">
                  <a
                    href="tel:+919876543210"
                    className="hover:text-[#D4A85F] transition-colors"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Working Hours</dt>
                <dd>{BUSINESS_INFO.hours}</dd>
              </div>
              <div>
                <dt className="sr-only">Website</dt>
                <dd>{BUSINESS_INFO.website}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FFF8E9]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#FFF8E9]/75">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            Sample storefront created for NatureGlow Organics · Contact details and prices are
            demonstration data.
          </p>
        </div>
      </div>
    </footer>
  );
}
