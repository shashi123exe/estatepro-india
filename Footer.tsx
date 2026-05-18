import { Building2, Facebook, Twitter, Instagram, Linkedin, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const buyLinks = ['Apartments in Mumbai', 'Flats in Bangalore', 'Villas in Hyderabad', 'Plots in Chennai', 'Builder Floors Delhi', 'New Projects Pune'];
const rentLinks = ['1 BHK in Mumbai', '2 BHK in Bangalore', 'PG in Hyderabad', 'Furnished Flats Delhi', 'Co-living Spaces', 'Service Apartments'];
const companyLinks = ['About Us', 'Careers', 'Press', 'Blog', 'Investor Relations', 'Sitemap'];
const supportLinks = ['Help Centre', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Cookie Policy', 'RERA Compliance'];

const socialLinks = [
  { Icon: Facebook, label: 'Facebook' },
  { Icon: Twitter, label: 'Twitter' },
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Linkedin, label: 'LinkedIn' },
  { Icon: Youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-12 gap-8">
          {/* Brand col */}
          <div className="col-span-12 lg:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-none">EstatePro</p>
                <p className="text-amber-500 text-[11px] font-semibold tracking-widest uppercase">India</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              India's most trusted real estate platform. Connecting 15 lakh+ families to their dream homes since 2015.
            </p>

            {/* Contact */}
            <div className="space-y-2.5 mb-6">
              <div className="flex items-center gap-2.5 text-sm">
                <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>1800-123-4567 (Toll Free)</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>support@estateproindia.com</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>DLF Cyber City, Gurugram, Haryana 122002</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-amber-500/20 hover:border-amber-500/30 hover:text-amber-400 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h4 className="text-white font-semibold text-sm mb-4">Buy Properties</h4>
            <ul className="space-y-2.5">
              {buyLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm hover:text-amber-400 transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h4 className="text-white font-semibold text-sm mb-4">Rent / PG</h4>
            <ul className="space-y-2.5">
              {rentLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm hover:text-amber-400 transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm hover:text-amber-400 transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h4 className="text-white font-semibold text-sm mb-4">Support</h4>
            <ul className="space-y-2.5">
              {supportLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm hover:text-amber-400 transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-wrap gap-4 mb-8 items-center">
            <span className="text-xs text-gray-600 font-medium uppercase tracking-wider">Certified & Compliant:</span>
            {['RERA Compliant', 'ISO 27001', 'MahaRERA', 'CREDAI Partner', 'RBI Approved Partner'].map((badge) => (
              <span
                key={badge}
                className="px-3 py-1 border border-white/10 rounded-full text-xs text-gray-400 bg-white/5"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* App store links */}
          <div className="flex flex-wrap gap-3 mb-8">
            <a
              href="#"
              className="flex items-center gap-2.5 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
            >
              <svg className="w-5 h-5 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.78 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
              </svg>
              <div>
                <p className="text-[10px] text-gray-500 leading-none">Download on the</p>
                <p className="text-xs text-white font-semibold leading-tight">App Store</p>
              </div>
            </a>
            <a
              href="#"
              className="flex items-center gap-2.5 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
            >
              <svg className="w-5 h-5 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76C3.06 23.69 3 23.56 3 23.38V0.62C3 0.44 3.06 0.31 3.18 0.24L3.22 0.2L13.65 10.63V10.88L3.22 21.31L3.18 23.76ZM17.29 14.32L14.09 11.12V10.73L17.29 7.53L17.35 7.57L21.14 9.69C22.23 10.3 22.23 11.3 21.14 11.9L17.35 14.02L17.29 14.32ZM4.05 22.31L13.65 12.71L16.87 15.93L5.25 22.76C4.85 23 4.38 22.99 4.05 22.31ZM4.05 1.44C4.38 0.76 4.85 0.75 5.25 1.01L16.87 7.84L13.65 11.06L4.05 1.44Z"/>
              </svg>
              <div>
                <p className="text-[10px] text-gray-500 leading-none">Get it on</p>
                <p className="text-xs text-white font-semibold leading-tight">Google Play</p>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            © 2024 EstatePro India Pvt. Ltd. All rights reserved. CIN: U70200MH2015PTC264751
          </p>
          <p className="text-xs text-gray-600">
            Made with care in India 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
}
