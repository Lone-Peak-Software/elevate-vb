import { useState } from 'react';
import { Mail, Instagram, Facebook, MapPin, Send } from 'lucide-react';

const F = "'Barlow Condensed', sans-serif";

export default function Contact() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `From: ${form.firstName} ${form.lastName}\nEmail: ${form.email}\n\n${form.message}`
    );
    const subject = encodeURIComponent(form.subject || 'Website Inquiry');
    window.location.href = `mailto:info@elevate-vb.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="bg-[#0d0618] pt-20">
      {/* Header */}
      <section className="py-16 bg-[#08030f] relative overflow-hidden">
        <div className="court-lines absolute inset-0 pointer-events-none opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-[#16A34A]" />
            <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
              Get in Touch
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase leading-none" style={{ fontFamily: F }}>
            Contact <span className="text-[#7C3AED]">Us</span>
          </h1>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <div>
            <h2 className="text-3xl font-black uppercase mb-8" style={{ fontFamily: F }}>
              Reach <span className="text-[#7C3AED]">Out</span>
            </h2>

            <div className="space-y-4 mb-10">
              <a
                href="mailto:info@elevate-vb.com"
                className="flex items-center gap-4 p-5 border border-white/10 bg-white/[0.02] hover:border-[#7C3AED]/40 transition-all group"
              >
                <div className="w-10 h-10 bg-[#7C3AED]/20 rounded flex items-center justify-center shrink-0 group-hover:bg-[#7C3AED]/30 transition-colors">
                  <Mail size={18} className="text-[#7C3AED]" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-0.5" style={{ fontFamily: F }}>Email</div>
                  <div className="text-white font-medium">info@elevate-vb.com</div>
                </div>
              </a>

              <a
                href="https://www.instagram.com/elevate_vb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 border border-white/10 bg-white/[0.02] hover:border-[#7C3AED]/40 transition-all group"
              >
                <div className="w-10 h-10 bg-[#7C3AED]/20 rounded flex items-center justify-center shrink-0 group-hover:bg-[#7C3AED]/30 transition-colors">
                  <Instagram size={18} className="text-[#7C3AED]" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-0.5" style={{ fontFamily: F }}>Instagram</div>
                  <div className="text-white font-medium">@elevate_vb</div>
                </div>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61585596465667"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 border border-white/10 bg-white/[0.02] hover:border-[#7C3AED]/40 transition-all group"
              >
                <div className="w-10 h-10 bg-[#7C3AED]/20 rounded flex items-center justify-center shrink-0 group-hover:bg-[#7C3AED]/30 transition-colors">
                  <Facebook size={18} className="text-[#7C3AED]" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-0.5" style={{ fontFamily: F }}>Facebook</div>
                  <div className="text-white font-medium">Elevate VB on Facebook</div>
                </div>
              </a>
            </div>

            {/* Venues */}
            <div className="border border-[#7C3AED]/20 p-6 space-y-5">
              <div className="text-xs font-bold tracking-[0.3em] uppercase text-[#16A34A] mb-4" style={{ fontFamily: F }}>
                Our Venues
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin size={14} className="text-[#7C3AED] mt-0.5 shrink-0" />
                <div>
                  <div className="text-white font-bold">COED League — Hawks Gym</div>
                  <div className="text-gray-500">Bozeman High School · 205 N 11th Ave · Tuesdays</div>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin size={14} className="text-white/30 mt-0.5 shrink-0" />
                <div>
                  <div className="text-white font-bold">Women's League — Petra Academy</div>
                  <div className="text-gray-500">4720 Classical Way, Bozeman · Spring season</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2 className="text-3xl font-black uppercase mb-8" style={{ fontFamily: F }}>
              Send a <span className="text-[#7C3AED]">Message</span>
            </h2>

            {sent ? (
              <div className="border border-[#16A34A]/40 bg-[#16A34A]/10 p-8 text-center">
                <div className="text-[#16A34A] text-4xl font-black mb-3" style={{ fontFamily: F }}>Sent!</div>
                <p className="text-gray-400 text-sm">
                  Your email client should have opened. If not, email us directly at{' '}
                  <a href="mailto:info@elevate-vb.com" className="text-[#7C3AED] hover:text-white transition-colors">
                    info@elevate-vb.com
                  </a>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2" style={{ fontFamily: F }}>
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 text-white text-sm px-4 py-3 placeholder-gray-700 focus:outline-none focus:border-[#7C3AED]/60 transition-colors"
                      placeholder="Jane"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2" style={{ fontFamily: F }}>
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 text-white text-sm px-4 py-3 placeholder-gray-700 focus:outline-none focus:border-[#7C3AED]/60 transition-colors"
                      placeholder="Smith"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2" style={{ fontFamily: F }}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 text-white text-sm px-4 py-3 placeholder-gray-700 focus:outline-none focus:border-[#7C3AED]/60 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2" style={{ fontFamily: F }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 text-white text-sm px-4 py-3 placeholder-gray-700 focus:outline-none focus:border-[#7C3AED]/60 transition-colors"
                    placeholder="Team registration, open gym, general question…"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2" style={{ fontFamily: F }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-white/5 border border-white/10 text-white text-sm px-4 py-3 placeholder-gray-700 focus:outline-none focus:border-[#7C3AED]/60 transition-colors resize-none"
                    placeholder="Tell us how we can help…"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-[#16A34A] text-white py-4 font-black uppercase tracking-widest text-sm hover:bg-[#15803D] transition-colors"
                  style={{ fontFamily: F }}
                >
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
