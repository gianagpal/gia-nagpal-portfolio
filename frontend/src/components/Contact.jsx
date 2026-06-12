import React, { useState } from 'react';
import { Mail, MapPin, Send, Twitter, Facebook, Linkedin, Github, Phone } from 'lucide-react';
import { useInView } from '../hooks/useInView';

// ─── Contact info ──────────────────────────────────────────────────────────────
const CONTACT_INFO = [
  { Icon: Mail, label: 'Email', value: 'gianagpal08@gmail.com', href: 'mailto:gia.nagpal@email.com' },
  { Icon: MapPin, label: 'Location', value: 'Toronto, ON', href: '#' },
];

const SOCIAL = [
  { Icon: Linkedin, href: 'https://www.linkedin.com/in/gia-nagpal', label: 'LinkedIn' },
  { Icon: Github, href: 'https://github.com/gianagpal', label: 'GitHub' },
];

// ─── Contact Component ─────────────────────────────────────────────────────────
const Contact = () => {
  const [leftRef, leftVisible] = useInView(0.2);
  const [rightRef, rightVisible] = useInView(0.2);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with actual form submission logic (EmailJS, Formspree, etc.)
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass =
    'w-full bg-slate-800/50 border border-slate-700/60 rounded-xl px-4 py-3 text-white placeholder-slate-500 font-dm-sans text-sm focus:outline-none focus:border-blue-brand/60 focus:ring-1 focus:ring-blue-brand/30 transition-colors duration-200';

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-28 bg-navy overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl opacity-8 pointer-events-none"
        style={{ background: '#2738F5' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-sm font-dm-sans text-blue-brand tracking-[0.2em] uppercase mb-3">Let's talk</p>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold text-white">Get In Touch</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-blue-brand" />
          <p className="mt-4 text-slate-400 font-dm-sans max-w-lg mx-auto">
            Whether you have a project idea, an opportunity, or just want to say hi —
            my inbox is always open.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* ── LEFT: Info ─────────────────────────────────────────────── */}
          <div
            ref={leftRef}
            className={`space-y-8 transition-all duration-700 ${leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            {/* Contact info cards */}
            <div className="space-y-4">
              {CONTACT_INFO.map(({ Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  data-testid={`contact-info-${label.toLowerCase()}`}
                  className="flex items-center gap-4 glass-card rounded-2xl p-4 hover:border-blue-brand/30 transition-colors duration-200 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(39,56,245,0.15)', border: '1px solid rgba(39,56,245,0.2)' }}
                  >
                    <Icon size={18} style={{ color: '#2738F5' }} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-dm-sans uppercase tracking-wider">{label}</p>
                    <p className="text-sm text-slate-200 font-dm-sans group-hover:text-white transition-colors duration-200">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p className="text-xs text-slate-500 font-dm-sans uppercase tracking-widest mb-4">Follow me</p>
              <div className="flex items-center gap-3">
                {SOCIAL.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    data-testid={`contact-social-${label.toLowerCase()}`}
                    className="w-11 h-11 rounded-xl flex items-center justify-center border border-slate-700 text-slate-400 hover:text-white hover:border-blue-brand/50 hover:bg-blue-brand/10 transition-colors duration-200"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability banner */}
            <div
              className="rounded-2xl p-5"
              style={{ background: 'rgba(39,56,245,0.08)', border: '1px solid rgba(39,56,245,0.2)' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-semibold text-white font-dm-sans">Available for Work</span>
              </div>
              <p className="text-sm text-slate-400 font-dm-sans">
                Currently open to internship opportunities, freelance projects, and collaborations.
              </p>
            </div>
          </div>

          {/* ── RIGHT: Form ───────────────────────────────────────────── */}
          <div
            ref={rightRef}
            className={`transition-all duration-700 delay-200 ${rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <form
              onSubmit={handleSubmit}
              data-testid="contact-form"
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs text-slate-400 font-dm-sans mb-1.5 uppercase tracking-wide">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    data-testid="contact-input-name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 font-dm-sans mb-1.5 uppercase tracking-wide">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    data-testid="contact-input-email"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 font-dm-sans mb-1.5 uppercase tracking-wide">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  data-testid="contact-input-subject"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 font-dm-sans mb-1.5 uppercase tracking-wide">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or idea..."
                  required
                  rows={5}
                  data-testid="contact-input-message"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                data-testid="contact-submit-btn"
                className={`w-full flex items-center justify-center gap-2.5 py-3.5 font-semibold font-dm-sans text-sm rounded-xl transition-all duration-200 ${
                  submitted
                    ? 'bg-emerald-600 text-white'
                    : 'bg-blue-brand hover:bg-blue-brand-light text-white btn-blue-glow'
                }`}
              >
                <Send size={16} />
                {submitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
