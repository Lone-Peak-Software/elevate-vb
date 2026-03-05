import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Trophy, MapPin, ArrowRight, Instagram, Facebook } from 'lucide-react';

const F = "'Barlow Condensed', sans-serif";

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-in-up');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const pillars = [
  {
    icon: Users,
    title: 'Community First',
    desc: 'We built Elevate VB because we wanted a place to play and connect. Every team, every player is part of the family.',
  },
  {
    icon: Trophy,
    title: 'All Skill Levels',
    desc: "Whether you're a seasoned competitive player or picking up a volleyball for the first time — you belong here.",
  },
  {
    icon: MapPin,
    title: 'Gallatin Valley',
    desc: 'Proudly based in Bozeman, MT. We run leagues at Bozeman High School and Petra Academy throughout the year.',
  },
];

export default function About() {
  useScrollReveal();

  return (
    <div className="bg-[#0d0618] pt-20">
      {/* Header */}
      <section className="py-16 bg-[#08030f] relative overflow-hidden">
        <div className="court-lines absolute inset-0 pointer-events-none opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="fade-in-up flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-[#16A34A]" />
            <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
              Our Story
            </span>
          </div>
          <h1 className="fade-in-up text-6xl md:text-8xl font-black uppercase leading-none" style={{ fontFamily: F }}>
            About <span className="text-[#7C3AED]">Us</span>
          </h1>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="fade-in-up text-3xl md:text-4xl font-black uppercase mb-6" style={{ fontFamily: F }}>
              Your Home for Adult Volleyball<br />
              <span className="text-[#7C3AED]">in the Gallatin Valley</span>
            </h2>
            <div className="space-y-5 text-gray-300 leading-relaxed font-light">
              <p className="fade-in-up">
                Elevate Volleyball is your home for adult volleyball in the Gallatin Valley. Founded
                by three passionate volleyball players who wanted a place to play and decided to
                create it themselves.
              </p>
              <p className="fade-in-up">
                Through our love of the sport, we have built a community where players of all skill
                levels can connect and compete. From first-timers to seasoned athletes, everyone is
                welcome on our courts.
              </p>
              <p className="fade-in-up">
                We run indoor and outdoor leagues, tournaments, and open gyms. Come play competitive
                volleyball, meet like-minded players, and be part of a community that loves the
                game as much as you do.
              </p>
            </div>

            <div className="fade-in-up mt-10 flex flex-wrap gap-4">
              <a
                href="https://www.instagram.com/elevate_vb"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border border-[#7C3AED]/40 text-[#7C3AED] px-6 py-3 font-black uppercase tracking-widest text-sm hover:bg-[#7C3AED]/10 transition-colors"
                style={{ fontFamily: F }}
              >
                <Instagram size={16} /> @elevate_vb
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61585596465667"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border border-white/10 text-gray-400 px-6 py-3 font-black uppercase tracking-widest text-sm hover:text-white hover:border-white/30 transition-colors"
                style={{ fontFamily: F }}
              >
                <Facebook size={16} /> Facebook
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="fade-in-up relative">
            <div
              className="aspect-[4/3] bg-cover bg-center relative overflow-hidden"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=900&q=80')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0d0618]/50 to-[#7C3AED]/20" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[#08030f] border border-[#7C3AED]/30 p-6">
              <div className="text-xs text-[#16A34A] font-bold tracking-[0.2em] uppercase mb-1" style={{ fontFamily: F }}>
                Founded By
              </div>
              <div className="text-white font-black uppercase text-lg" style={{ fontFamily: F }}>
                Players For Players
              </div>
              <div className="text-gray-500 text-sm">Bozeman, MT</div>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mt-24">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="fade-in-up border border-white/10 bg-white/[0.02] p-8 hover:border-[#7C3AED]/30 transition-colors"
            >
              <p.icon size={28} className="text-[#7C3AED] mb-5" />
              <h3 className="text-xl font-black uppercase mb-3 text-white" style={{ fontFamily: F }}>
                {p.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* What we offer */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="fade-in-up flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-[#16A34A]" />
            <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
              What We Offer
            </span>
          </div>
          <h2 className="fade-in-up text-4xl md:text-5xl font-black uppercase mb-10" style={{ fontFamily: F }}>
            More Than Just <span className="text-[#7C3AED]">Leagues</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Indoor Leagues', desc: 'COED and Women\'s 6v6 leagues all year long' },
              { label: 'Outdoor Leagues', desc: 'Seasonal outdoor volleyball when the weather allows' },
              { label: 'Tournaments', desc: 'Competitive events like the January Joust' },
              { label: 'Open Gyms', desc: 'Drop-in play sessions for casual practice and fun' },
            ].map((item) => (
              <div
                key={item.label}
                className="fade-in-up bg-[#7C3AED]/5 border border-[#7C3AED]/15 p-5 hover:border-[#7C3AED]/40 transition-colors"
              >
                <div className="text-white font-black uppercase text-sm mb-2" style={{ fontFamily: F }}>
                  {item.label}
                </div>
                <div className="text-gray-500 text-xs leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="fade-in-up mt-20 text-center">
          <h3 className="text-3xl font-black uppercase mb-4" style={{ fontFamily: F }}>
            Ready to Join the <span className="text-[#7C3AED]">Community?</span>
          </h3>
          <p className="text-gray-400 mb-8">Keep up with our latest events on social media or reach out directly.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://elevate-vb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#16A34A] text-white px-8 py-4 font-black uppercase tracking-widest hover:bg-[#15803D] transition-colors"
              style={{ fontFamily: F }}
            >
              Register at elevate-vb.com <ArrowRight size={18} />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 border border-[#7C3AED]/40 text-[#7C3AED] px-8 py-4 font-black uppercase tracking-widest hover:bg-[#7C3AED]/10 transition-colors"
              style={{ fontFamily: F }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
