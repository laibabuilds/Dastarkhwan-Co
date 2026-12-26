import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { FAQS, FLAGSHIP_LOCATION } from '../data/restaurant';

const CAREERS = [
  { role: 'Senior Line Chef — Hearth & Handi', location: 'Gulberg III', type: 'Full-Time' },
  { role: 'Specialty Barista & Cold Brew Lead', location: 'DHA Phase 5', type: 'Full-Time' },
  { role: 'Floor Host & Guest Concierge', location: 'Mall Road Heritage House', type: 'Evening Shift' },
  { role: 'Prep Baker — Brioche & Paratha Lab', location: 'Johar Town', type: 'Morning Shift' },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [appliedRole, setAppliedRole] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !email.includes('@') || message.trim().length < 8) {
      setError('Please enter your name, a valid demo email, and a brief message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
            Get in Touch
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
            Contact, Careers &amp; Policies
          </h1>
          <p className="mt-4 text-base text-[#D7C6AE] max-w-2xl leading-relaxed">
            Reach our demo hospitality desk, explore roles inside our Lahore kitchens,
            or browse answers to common questions.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 space-y-20">
        {/* Contact Details + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl text-[#F5EFE5]">Hospitality Desk</h2>
            <div className="space-y-4 text-sm text-[#D7C6AE]">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C98055] shrink-0 mt-1" />
                <span>{FLAGSHIP_LOCATION.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C98055] shrink-0" />
                <span className="font-mono">{FLAGSHIP_LOCATION.phone}</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C98055] shrink-0" />
                <span>hello@dastarkhwan.demo</span>
              </p>
            </div>
            <div className="pt-5 border-t border-[#D7C6AE]/14 space-y-2 text-xs text-[#A69A8A]">
              <p>Hours: Daily · 12:30 PM – 1:00 AM PKT</p>
              <p>Social: Instagram · Facebook · YouTube (@dastarkhwanlahore.demo)</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#191715] border border-[#D7C6AE]/14 p-7 sm:p-9">
            {sent ? (
              <div className="py-8 space-y-4">
                <CheckCircle2 className="w-9 h-9 text-[#C98055]" />
                <h3 className="font-serif text-3xl text-[#F5EFE5]">Demo Message Sent</h3>
                <p className="text-sm text-[#D7C6AE]">
                  Thank you, {name}. No external email was transmitted—this form simulates
                  a submission Confirmation in the browser.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 text-xs font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] cursor-pointer"
                >
                  Write Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-serif text-2xl text-[#F5EFE5]">Send a Note</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs text-[#C98055] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs text-[#C98055] mb-1.5">
                      Email (Demo) *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-topic" className="block text-xs text-[#C98055] mb-1.5">
                    Topic
                  </label>
                  <select
                    id="c-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                  >
                    <option>General Question</option>
                    <option>Dining Feedback</option>
                    <option>Private Events</option>
                    <option>Press &amp; Collaborations</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-msg" className="block text-xs text-[#C98055] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                  />
                </div>
                {error && <p className="text-xs text-[#E07C64]">{error}</p>}
                <button
                  type="submit"
                  className="px-7 py-3.5 text-sm font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors cursor-pointer"
                >
                  Send Demo Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Careers */}
        <section className="pt-14 border-t border-[#D7C6AE]/14">
          <h2 className="font-serif text-3xl text-[#F5EFE5] mb-6">Careers in Our Kitchens</h2>
          <div className="divide-y divide-[#D7C6AE]/14 border-y border-[#D7C6AE]/14">
            {CAREERS.map((job) => (
              <div
                key={job.role}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-serif text-2xl text-[#F5EFE5]">{job.role}</h3>
                  <p className="text-xs text-[#A69A8A] mt-1">
                    {job.location} · {job.type}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAppliedRole(job.role)}
                  className="px-5 py-2.5 text-xs font-medium border border-[#C98055] text-[#F5EFE5] hover:bg-[#A65F36] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-center"
                >
                  {appliedRole === job.role ? 'Interest Noted (Demo)' : 'Express Interest'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs Accordion */}
        <section className="pt-6">
          <h2 className="font-serif text-3xl text-[#F5EFE5] mb-6">Frequently Asked Questions</h2>
          <div className="divide-y divide-[#D7C6AE]/14 border-y border-[#D7C6AE]/14">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl sm:text-2xl text-[#F5EFE5]">{faq.q}</span>
                    <ChevronDown
                      className={[
                        'w-5 h-5 text-[#C98055] shrink-0 transition-transform duration-200',
                        isOpen && 'rotate-180',
                      ].join(' ')}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-[#D7C6AE] leading-relaxed max-w-3xl">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Policies & Privacy */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-8 border-t border-[#D7C6AE]/14 text-sm text-[#D7C6AE]">
          <div>
            <h2 className="font-serif text-2xl text-[#F5EFE5] mb-3">Restaurant Policies</h2>
            <p className="leading-relaxed">
              This portfolio showcase represents a fictional Lahore restaurant concept.
              Table holds in production would carry a 15-minute grace window and dietary
              cross-contact disclosures for gluten, dairy, sesame, and tree nuts.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-[#F5EFE5] mb-3">Privacy &amp; Demo Data</h2>
            <p className="leading-relaxed">
              Your shopping bag, loyalty points, active simulated order, and demo
              reservations live exclusively inside your browser’s localStorage. Zero
              personal data is transmitted to external payment processors or third-party
              servers.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
