import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const F = "'Barlow Condensed', sans-serif";

type NavChild = { label: string; to: string };
type NavItem = { label: string; to: string; children?: NavChild[] };

const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'COED',
    to: '/coed',
    children: [
      { label: 'Standings', to: '/coed#standings' },
      { label: 'Schedule', to: '/coed#schedule' },
      { label: 'Location', to: '/coed#location' },
      { label: 'Rules', to: '/coed#rules' },
    ],
  },
  {
    label: "Women's",
    to: '/womens',
    children: [
      { label: 'Standings', to: '/womens#standings' },
      { label: 'Schedule', to: '/womens#schedule' },
      { label: 'Location', to: '/womens#location' },
      { label: 'Rules', to: '/womens#rules' },
    ],
  },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to.split('#')[0]);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0d0618]/95 backdrop-blur-md border-b border-[#7C3AED]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group shrink-0" onClick={() => setMobileOpen(false)}>
          <div className="w-9 h-9 bg-[#7C3AED] rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
            <span className="text-white font-black text-xs" style={{ fontFamily: F }}>EVB</span>
          </div>
          <div>
            <span className="text-lg font-black tracking-[0.1em] uppercase text-white block leading-none" style={{ fontFamily: F }}>
              ELEVATE VB
            </span>
            <span className="text-[9px] text-[#7C3AED] font-bold tracking-[0.18em] uppercase">
              Your Home for Adult Volleyball
            </span>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-0.5 text-sm font-bold tracking-widest uppercase" style={{ fontFamily: F }}>
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.to}
                  className={`flex items-center gap-1 px-3 py-2 transition-colors ${
                    isActive(item.to) ? 'text-white' : 'text-gray-400 hover:text-[#16A34A]'
                  }`}
                >
                  {item.label}
                  <ChevronDown size={12} className="transition-transform group-hover:rotate-180" />
                </Link>
                <div
                  className={`absolute top-full left-0 pt-1 transition-all ${
                    openDropdown === item.label ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="bg-[#0d0618] border border-[#7C3AED]/30 py-1 min-w-[150px] shadow-xl shadow-black/50">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.to}
                        className="block px-4 py-2.5 text-xs text-gray-400 hover:text-white hover:bg-[#7C3AED]/10 transition-colors tracking-widest uppercase"
                        onClick={() => setOpenDropdown(null)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className={`px-3 py-2 transition-colors ${
                  isActive(item.to) ? 'text-white' : 'text-gray-400 hover:text-[#16A34A]'
                }`}
              >
                {item.label}
              </Link>
            )
          )}
          <a
            href="https://elevate-vb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 bg-[#16A34A] text-white px-5 py-2 font-black tracking-widest hover:bg-[#15803D] transition-colors uppercase text-xs"
          >
            Join Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-[#7C3AED] p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0d0618] border-t border-[#7C3AED]/20 px-5 py-4 flex flex-col gap-0.5 max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label}>
              <Link
                to={item.to}
                className="block py-2.5 text-sm font-black tracking-widest uppercase text-gray-300 hover:text-white"
                style={{ fontFamily: F }}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="pl-4 flex flex-col">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.to}
                      className="block py-2 text-xs font-bold tracking-widest uppercase text-gray-500 hover:text-[#7C3AED]"
                      style={{ fontFamily: F }}
                      onClick={() => setMobileOpen(false)}
                    >
                      — {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a
            href="https://elevate-vb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 bg-[#16A34A] text-white py-3 text-center font-black tracking-widest uppercase text-sm"
            style={{ fontFamily: F }}
            onClick={() => setMobileOpen(false)}
          >
            Join Now
          </a>
        </div>
      )}
    </nav>
  );
}
