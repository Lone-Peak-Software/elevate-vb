import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail } from 'lucide-react';

const F = "'Barlow Condensed', sans-serif";

export default function Footer() {
  return (
    <footer className="border-t border-[#7C3AED]/20 bg-[#08030f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#7C3AED] rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-sm" style={{ fontFamily: F }}>EVB</span>
              </div>
              <span className="text-xl font-black tracking-[0.12em] uppercase text-white" style={{ fontFamily: F }}>
                ELEVATE VB
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Your Home for Adult Volleyball in Bozeman, MT. Founded by players, for players. Indoor
              and outdoor leagues, tournaments, and open gyms in the Gallatin Valley.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/elevate_vb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#7C3AED]/30 flex items-center justify-center text-gray-500 hover:text-[#7C3AED] hover:border-[#7C3AED] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61585596465667"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#7C3AED]/30 flex items-center justify-center text-gray-500 hover:text-[#7C3AED] hover:border-[#7C3AED] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="mailto:info@elevate-vb.com"
                className="w-9 h-9 border border-[#7C3AED]/30 flex items-center justify-center text-gray-500 hover:text-[#7C3AED] hover:border-[#7C3AED] transition-colors"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* COED */}
          <div>
            <h4 className="text-xs font-black tracking-[0.3em] uppercase text-[#16A34A] mb-4" style={{ fontFamily: F }}>
              COED League
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Standings', to: '/coed#standings' },
                { label: 'Schedule', to: '/coed#schedule' },
                { label: 'Location', to: '/coed#location' },
                { label: 'Rules', to: '/coed#rules' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-gray-500 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Women's */}
          <div>
            <h4 className="text-xs font-black tracking-[0.3em] uppercase text-[#16A34A] mb-4" style={{ fontFamily: F }}>
              Women's League
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Standings', to: '/womens#standings' },
                { label: 'Schedule', to: '/womens#schedule' },
                { label: 'Location', to: '/womens#location' },
                { label: 'Rules', to: '/womens#rules' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-gray-500 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Site + Contact */}
          <div>
            <h4 className="text-xs font-black tracking-[0.3em] uppercase text-[#16A34A] mb-4" style={{ fontFamily: F }}>
              More
            </h4>
            <ul className="space-y-2 mb-5">
              {[
                { label: 'Photo Gallery', to: '/gallery' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-gray-500 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-1 text-xs text-gray-600">
              <div>info@elevate-vb.com</div>
              <div>Bozeman, MT 59715</div>
              <a
                href="https://elevate-vb.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7C3AED] hover:text-[#8B5CF6] transition-colors"
              >
                Register at elevate-vb.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Elevate VB · Bozeman, MT · Your Home for Adult Volleyball</p>
          <p>
            Built by{' '}
            <a
              href="https://www.lonepeakdesigns.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C3AED] hover:text-[#8B5CF6] transition-colors"
            >
              Lone Peak Designs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
