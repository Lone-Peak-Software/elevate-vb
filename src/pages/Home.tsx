import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Users, Calendar, ChevronRight, MapPin, Camera } from 'lucide-react';

const F = "'Barlow Condensed', sans-serif";

const standings = [
  { rank: 1, team: 'Big dawgz', points: 13 },
  { rank: 2, team: 'Setting Ducks', points: 7 },
  { rank: 3, team: 'Quarter Black', points: 5 },
  { rank: 4, team: 'Diggalicious Divas', points: 3 },
  { rank: 5, team: 'Frog Hops', points: -2 },
];

const BASE = 'https://elevate-vb.com/wp-content/gallery/january-joust-2026-8/';
const galleryPreview = [
  `${BASE}IMG_1415.JPG`,
  `${BASE}IMG_1436.JPG`,
  `${BASE}IMG_1457-2.JPG`,
  `${BASE}IMG_1475.JPG`,
  `${BASE}IMG_1492-2.JPG`,
  `${BASE}IMG_1521.JPG`,
];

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

export default function Home() {
  useScrollReveal();

  return (
    <div className="bg-[#0d0618]">
      {/* ── HERO ───────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=1800&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0618] via-[#0d0618]/90 to-[#0d0618]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0618] via-transparent to-transparent" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#7C3AED]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-[#16A34A]/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 right-24 w-px h-full bg-[#7C3AED]" />
          <div className="absolute top-0 right-8 w-px h-full bg-[#16A34A]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-[#16A34A]" />
              <span className="text-[#16A34A] text-sm font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
                Gallatin Valley's Premier Volleyball League
              </span>
            </div>
            <h1 className="text-7xl sm:text-8xl md:text-9xl font-black uppercase leading-none tracking-tight mb-6" style={{ fontFamily: F }}>
              YOUR<br />
              <span className="text-[#7C3AED]">HOME</span><br />
              FOR BALL
            </h1>
            <p className="text-gray-300 text-xl mb-10 max-w-xl leading-relaxed font-light">
              Adult indoor volleyball leagues in Bozeman. COED &amp; Women's leagues — all skill
              levels welcome. Built by players, for players.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://elevate-vb.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#16A34A] text-white px-8 py-4 text-lg font-black tracking-widest uppercase hover:bg-[#15803D] transition-all group"
                style={{ fontFamily: F }}
              >
                Register Your Team
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to="/coed#schedule"
                className="inline-flex items-center gap-3 border-2 border-[#7C3AED]/50 text-white px-8 py-4 text-lg font-black tracking-widest uppercase hover:border-[#7C3AED] transition-all"
                style={{ fontFamily: F }}
              >
                View Schedule
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 mt-16 pt-8 border-t border-white/10">
              {[
                { value: '8', label: 'Teams Competing' },
                { value: '2', label: 'Active Leagues' },
                { value: '6v6', label: 'Indoor Format' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-6 sm:gap-8">
                  {i > 0 && <div className="w-px h-12 bg-white/20" />}
                  <div>
                    <div className="text-4xl font-black text-[#7C3AED]" style={{ fontFamily: F }}>{stat.value}</div>
                    <div className="text-xs font-bold tracking-widest uppercase text-gray-400 mt-1">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── LEAGUES ─────────────────────────────────── */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="fade-in-up flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-[#16A34A]" />
            <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
              Active Leagues
            </span>
          </div>
          <h2 className="fade-in-up text-5xl md:text-6xl font-black uppercase mb-16" style={{ fontFamily: F }}>
            Pick Your <span className="text-[#7C3AED]">League</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* COED */}
            <Link
              to="/coed"
              className="fade-in-up relative overflow-hidden group border border-[#7C3AED]/40 hover:border-[#7C3AED] transition-all duration-300 block"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=900&q=80')" }}
              />
              <div className="absolute inset-0 bg-[#0d0618]/80 group-hover:bg-[#0d0618]/70 transition-all" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#7C3AED]/15 to-transparent opacity-0 group-hover:opacity-100 transition-all" />
              <div className="relative z-10 p-8 sm:p-10">
                <div className="inline-block bg-[#16A34A] text-white text-xs font-black tracking-[0.2em] uppercase px-3 py-1 mb-6" style={{ fontFamily: F }}>
                  Winter Season Active
                </div>
                <h3 className="text-4xl sm:text-5xl font-black uppercase mb-3" style={{ fontFamily: F }}>
                  COED<br />League
                </h3>
                <p className="text-gray-300 mb-6 font-light">
                  Mixed gender 6v6 indoor volleyball. Minimum 2 women on the court. All skill levels welcome.
                </p>
                <ul className="space-y-2 mb-8 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><MapPin size={14} className="text-[#16A34A] shrink-0" /> Bozeman High School – Hawks Gym</li>
                  <li className="flex items-center gap-2"><Calendar size={14} className="text-[#16A34A] shrink-0" /> Tuesday nights · 7:00 PM &amp; 8:00 PM</li>
                  <li className="flex items-center gap-2"><Users size={14} className="text-[#16A34A] shrink-0" /> 8 teams · Standings, Schedule, Rules inside</li>
                </ul>
                <span className="inline-flex items-center gap-2 text-[#7C3AED] font-black uppercase tracking-widest text-sm group-hover:gap-4 transition-all group-hover:text-white" style={{ fontFamily: F }}>
                  Explore COED <ChevronRight size={16} />
                </span>
              </div>
            </Link>

            {/* Women's */}
            <Link
              to="/womens"
              className="fade-in-up relative overflow-hidden group border border-white/10 hover:border-[#7C3AED]/50 transition-all duration-300 block"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?w=900&q=80')" }}
              />
              <div className="absolute inset-0 bg-[#0d0618]/80 group-hover:bg-[#0d0618]/70 transition-all" />
              <div className="relative z-10 p-8 sm:p-10">
                <div className="inline-block border border-[#7C3AED]/50 text-[#8B5CF6] text-xs font-black tracking-[0.2em] uppercase px-3 py-1 mb-6" style={{ fontFamily: F }}>
                  Spring Season Coming
                </div>
                <h3 className="text-4xl sm:text-5xl font-black uppercase mb-3" style={{ fontFamily: F }}>
                  Women's<br />League
                </h3>
                <p className="text-gray-300 mb-6 font-light">
                  Women's only 6v6 indoor volleyball at Petra Academy. Spring season coming soon.
                </p>
                <ul className="space-y-2 mb-8 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><MapPin size={14} className="text-white/40 shrink-0" /> Petra Academy · 4720 Classical Way</li>
                  <li className="flex items-center gap-2"><Calendar size={14} className="text-white/40 shrink-0" /> Spring season · Schedule TBD</li>
                  <li className="flex items-center gap-2"><Users size={14} className="text-white/40 shrink-0" /> Standings, Schedule, Location &amp; Rules inside</li>
                </ul>
                <span className="inline-flex items-center gap-2 text-white/50 font-black uppercase tracking-widest text-sm group-hover:text-[#8B5CF6] group-hover:gap-4 transition-all" style={{ fontFamily: F }}>
                  Explore Women's <ChevronRight size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── STANDINGS PREVIEW ───────────────────────── */}
      <section className="py-24 bg-[#08030f] relative overflow-hidden">
        <div className="court-lines absolute inset-0 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="fade-in-up flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-8 bg-[#16A34A]" />
                <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>Winter COED League</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black uppercase" style={{ fontFamily: F }}>
                Current <span className="text-[#7C3AED]">Standings</span>
              </h2>
            </div>
            <p className="text-gray-500 text-sm mt-4 md:mt-0">W2=+2 · W3=+1 · L3=−1 · L2=−2</p>
          </div>

          <div className="space-y-2 mb-10">
            {standings.map((team, i) => (
              <div
                key={team.team}
                className={`fade-in-up flex items-center gap-4 px-5 py-4 border transition-all ${
                  i === 0
                    ? 'border-[#7C3AED] bg-[#7C3AED]/10 score-pulse'
                    : 'border-white/10 bg-white/[0.02] hover:bg-white/5 hover:border-white/20'
                }`}
              >
                <div className={`text-2xl font-black w-7 shrink-0 ${i === 0 ? 'text-[#7C3AED]' : 'text-gray-600'}`} style={{ fontFamily: F }}>
                  {team.rank}
                </div>
                <div className="flex-1 font-black uppercase tracking-wide text-white text-lg" style={{ fontFamily: F }}>{team.team}</div>
                {i === 0 && <Trophy size={15} className="text-[#16A34A] shrink-0" />}
                <div className={`text-2xl font-black ${team.points > 0 ? (i === 0 ? 'text-[#16A34A]' : 'text-white') : 'text-[#8B5CF6]'}`} style={{ fontFamily: F }}>
                  {team.points > 0 ? '+' : ''}{team.points}
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/coed#standings"
            className="fade-in-up inline-flex items-center gap-3 border border-[#7C3AED]/50 text-[#7C3AED] px-8 py-3 font-black uppercase tracking-widest hover:bg-[#7C3AED]/10 transition-all text-sm"
            style={{ fontFamily: F }}
          >
            Full Standings &amp; Rosters <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ─────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="fade-in-up flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-8 bg-[#16A34A]" />
                <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
                  January Joust 2026
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black uppercase" style={{ fontFamily: F }}>
                Photo <span className="text-[#7C3AED]">Gallery</span>
              </h2>
            </div>
            <Link
              to="/gallery"
              className="hidden sm:inline-flex items-center gap-2 text-[#7C3AED] font-black uppercase tracking-widest text-sm hover:text-white transition-colors"
              style={{ fontFamily: F }}
            >
              View All 31 Photos <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            {galleryPreview.map((src, i) => (
              <Link
                key={i}
                to="/gallery"
                className="fade-in-up aspect-[4/3] bg-[#08030f] overflow-hidden group relative border border-white/5 hover:border-[#7C3AED]/50 transition-colors"
              >
                <img
                  src={src}
                  alt={`January Joust 2026 — photo ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                {i === 5 && (
                  <div className="absolute inset-0 bg-[#0d0618]/70 flex items-center justify-center">
                    <div className="text-center">
                      <Camera size={28} className="text-[#7C3AED] mx-auto mb-2" />
                      <div className="text-white font-black text-sm uppercase tracking-widest" style={{ fontFamily: F }}>
                        View All 31
                      </div>
                    </div>
                  </div>
                )}
              </Link>
            ))}
          </div>

          <div className="sm:hidden">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-[#7C3AED] font-black uppercase tracking-widest text-sm hover:text-white transition-colors"
              style={{ fontFamily: F }}
            >
              View All 31 Photos <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT STRIP ─────────────────────────────── */}
      <section className="py-24 bg-[#08030f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="fade-in-up flex items-center gap-4 mb-4">
                <div className="h-px w-8 bg-[#16A34A]" />
                <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>Who We Are</span>
              </div>
              <h2 className="fade-in-up text-5xl md:text-6xl font-black uppercase mb-6" style={{ fontFamily: F }}>
                Built By <span className="text-[#7C3AED]">Players</span>
              </h2>
              <p className="fade-in-up text-gray-300 leading-relaxed mb-6 font-light">
                Elevate Volleyball was founded by three passionate volleyball players who wanted a
                place to play and decided to create it themselves. Through our love of the sport,
                we've built a community where players of all skill levels can connect and compete.
              </p>
              <p className="fade-in-up text-gray-300 leading-relaxed mb-8 font-light">
                We run indoor and outdoor leagues, tournaments, and open gyms across the Gallatin
                Valley. Come be part of a community that loves the game as much as you do.
              </p>
              <Link
                to="/about"
                className="fade-in-up inline-flex items-center gap-3 border border-[#7C3AED]/40 text-[#7C3AED] px-6 py-3 font-black uppercase tracking-widest text-sm hover:bg-[#7C3AED]/10 transition-colors"
                style={{ fontFamily: F }}
              >
                Our Full Story <ArrowRight size={16} />
              </Link>
            </div>
            <div className="fade-in-up relative">
              <div
                className="aspect-[4/3] bg-cover bg-center relative overflow-hidden"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=900&q=80')" }}
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-[#7C3AED]/30 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <section className="py-24 bg-[#7C3AED] relative overflow-hidden">
        <div className="court-lines absolute inset-0 pointer-events-none opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="fade-in-up inline-flex items-center gap-3 bg-[#16A34A] px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-white text-sm font-bold tracking-widest uppercase" style={{ fontFamily: F }}>
              Registration Open
            </span>
          </div>
          <h2 className="fade-in-up text-6xl md:text-7xl font-black uppercase mb-6 text-white leading-none" style={{ fontFamily: F }}>
            Ready to<br />
            <span className="text-[#16A34A]">Elevate?</span>
          </h2>
          <p className="fade-in-up text-white/80 text-xl mb-10 max-w-xl mx-auto font-light">
            Join Bozeman's most fun adult volleyball league. No experience too high or too low. Just show up and play.
          </p>
          <div className="fade-in-up flex flex-wrap gap-4 justify-center">
            <a
              href="https://elevate-vb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-[#7C3AED] px-10 py-5 text-lg font-black tracking-widest uppercase hover:bg-[#f0e8ff] transition-all"
              style={{ fontFamily: F }}
            >
              Register Your Team <ArrowRight size={20} />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 border-2 border-white text-white px-10 py-5 text-lg font-black tracking-widest uppercase hover:bg-white/10 transition-all"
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
