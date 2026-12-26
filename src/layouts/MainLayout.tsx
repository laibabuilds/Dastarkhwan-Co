import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  ShoppingBag,
  X,
  Check,
  Instagram,
  Facebook,
  Youtube,
  Gift,
} from 'lucide-react';
import { useCart } from '../store/CartContext';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { Preloader } from '../components/Preloader';
import { BookingDrawer } from '../components/BookingDrawer';
import { CartDrawer } from '../components/CartDrawer';
import { FLAGSHIP_LOCATION } from '../data/restaurant';

const PRIMARY_NAV = [
  { label: 'Home', target: '/', hash: '', to: '' },
  { label: '3D Tables', target: '/', hash: '#tables-3d', to: '' },
  { label: 'Menu', target: '/', hash: '#menu', to: '' },
  { label: 'Menu Sheet', target: '/full-menu', hash: '', to: '/full-menu' },
  { label: 'Story', target: '/', hash: '#story', to: '' },
  { label: 'Contact', target: '/', hash: '#contact', to: '' },
];

const EXTRA_PAGES = [
  { label: 'Full Menu Sheet (Prices)', to: '/full-menu' },
  { label: 'Full Menu Catalog', to: '/menu' },
  { label: 'Live Shelf & Kitchen Lab', to: '/shelf-lab' },
  { label: 'Online Ordering Checkout', to: '/order' },
  { label: 'Order Tracking', to: '/track' },
  { label: 'Ambience & Spaces', to: '/ambience' },
  { label: 'Reservations Page', to: '/reservations' },
  { label: 'All Lahore Locations', to: '/locations' },
  { label: 'Our Heritage Story', to: '/story' },
  { label: 'Catering & Events', to: '/catering' },
  { label: 'Visual Gallery', to: '/gallery' },
  { label: 'Deals & Gift Cards', to: '/deals' },
  { label: 'How This Works (Guide)', to: '/how-it-works' },
];

const LEGAL_COPY: Record<string, string> = {
  'Privacy Policy':
    'Dastarkhwan & Co. keeps your order bag, table draft, reservations, and loyalty points locally inside your browser storage. No payment details or personal records are sent to external servers.',
  'Terms of Service':
    'Menu prices, table holds, promo codes, and reservation confirmations shown here represent the Dastarkhwan & Co. Lahore interactive dining preview.',
  'Cookie Preferences':
    'We use zero advertising or cross-site tracking cookies. Essential browser storage only remembers your bag items, table draft, and whether you have seen the opening preloader.',
  Accessibility:
    'This site supports keyboard navigation, clear focus states, warm cream-on-espresso contrast, descriptive food photography alt text, Escape-to-close drawers and dialogs, and reduced-motion preferences.',
};

export function MainLayout({ children }: { children: React.ReactNode }) {
  const { cartCount, openCart, openBooking, toast, dismissToast } = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [legalTitle, setLegalTitle] = useState<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    setDrawerOpen(false);
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (target: string, hash: string) => {
    setDrawerOpen(false);
    if (!hash) {
      navigate(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) return;
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-[#1a1412] text-[#f4ede4]">
      {/* Opening Preloader (~1.75s with Skip button) */}
      <Preloader />

      {/* Slide-out Booking & Cart Drawers */}
      <BookingDrawer />
      <CartDrawer />

      {/* Clean Sticky Top Navigation Bar */}
      <header
        className={[
          'fixed top-0 inset-x-0 z-40 transition-all duration-300',
          scrolled || !isHome
            ? 'bg-[#1a1412]/95 shadow-[0_8px_28px_-14px_rgba(10,6,4,0.85)]'
            : 'bg-gradient-to-b from-[#1a1412]/88 via-[#1a1412]/38 to-transparent',
        ].join(' ')}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
          {/* Left: Brand Wordmark */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-serif text-[1.45rem] sm:text-[1.65rem] font-semibold tracking-tight text-[#f4ede4] hover:text-[#e0a458] transition-colors whitespace-nowrap shrink-0"
          >
            Dastarkhwan &amp; Co.
          </Link>

          {/* Middle: 5 concise single-line links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[14px] text-[#d6c5b3]"
          >
            {PRIMARY_NAV.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#e0a458]"
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.target, item.hash)}
                  className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#e0a458] cursor-pointer"
                >
                  {item.label}
                </button>
              )
            )}
          </nav>

          {/* Right: Cart icon (count) + Burnished Copper "Book a Table" button + mobile menu */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart with ${cartCount} items`}
              className="relative inline-flex items-center gap-1.5 px-2.5 py-2 text-sm text-[#f4ede4] hover:text-[#e0a458] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <motion.span
                key={cartCount}
                initial={prefersReduced ? false : { scale: 1.35 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.22 }}
                className="font-mono text-xs tabular-nums text-[#e0a458]"
              >
                {cartCount}
              </motion.span>
            </button>

            <button
              type="button"
              onClick={() => openBooking()}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold tracking-wide bg-[#c87d4b] text-[#140f0d] hover:bg-[#e0a458] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book a Table
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open full site navigation"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#f4ede4] hover:text-[#e0a458] hover:bg-[#261d19] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Full-Directory Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#140f0d]/80"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-sm bg-[#261d19] shadow-2xl h-full overflow-y-auto px-6 py-6 flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#e0a458]/15">
                <span className="font-serif text-xl font-semibold text-[#f4ede4]">
                  Dastarkhwan &amp; Co.
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#d6c5b3] hover:text-[#e0a458] hover:bg-[#1a1412]/60 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-5 space-y-1 border-b border-[#e0a458]/12">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#e0a458] mb-2">
                  Main Sections
                </p>
                {PRIMARY_NAV.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.target, item.hash)}
                    className="w-full text-left py-2 text-lg font-serif text-[#f4ede4] hover:text-[#e0a458] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="py-5 flex-1">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#e0a458] mb-2">
                  More Pages
                </p>
                <div className="grid grid-cols-1 gap-0.5">
                  {EXTRA_PAGES.map((p) => (
                    <Link
                      key={p.to}
                      to={p.to}
                      onClick={() => setDrawerOpen(false)}
                      className="py-1.5 text-sm text-[#d6c5b3] hover:text-[#e0a458] transition-colors"
                    >
                      {p.label}
                    </Link>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openBooking();
                }}
                className="w-full py-3 rounded-lg bg-[#c87d4b] text-[#140f0d] hover:bg-[#e0a458] transition-colors font-semibold text-xs tracking-wide cursor-pointer"
              >
                Book a Table
              </button>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={isHome ? 'flex-1' : 'flex-1 pt-[72px]'}>
        <motion.div
          key={location.pathname}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          {children}
        </motion.div>
      </main>

      {/* Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl bg-[#261d19] text-[#f4ede4] px-4 py-3 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.8)] max-w-sm"
          >
            <span className="w-6 h-6 rounded-full bg-[#1d4d3e] text-[#d7efe5] flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </span>
            <span className="text-sm">{toast.text}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="ml-2 text-[#a49282] hover:text-[#f4ede4] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rich Heritage Footer with Seasonal Table List, Gift Cards, Social & Legal Modals */}
      <footer className="bg-[#140f0d] mt-auto">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand & Socials */}
            <div className="lg:col-span-4 space-y-3.5">
              <p className="font-serif text-3xl font-semibold text-[#f4ede4]">
                Dastarkhwan &amp; Co.
              </p>
              <p className="text-sm text-[#d6c5b3]/85 leading-relaxed">
                Tradition on Every Plate. A New Taste of Lahore. Contemporary
                Pakistani dining uniting copper hearth craft, rooftop evenings, and
                warm hospitality at {FLAGSHIP_LOCATION.address}.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-lg bg-[#261d19] flex items-center justify-center text-[#d6c5b3] hover:text-[#e0a458] hover:bg-[#2e241f] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-lg bg-[#261d19] flex items-center justify-center text-[#d6c5b3] hover:text-[#e0a458] hover:bg-[#2e241f] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-lg bg-[#261d19] flex items-center justify-center text-[#d6c5b3] hover:text-[#e0a458] hover:bg-[#2e241f] transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links & Gift Cards */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-6 text-sm text-[#d6c5b3]">
              <ul className="space-y-2">
                <li className="text-[11px] uppercase tracking-[0.18em] text-[#e0a458] font-semibold mb-2.5">
                  Explore
                </li>
                <li><Link to="/full-menu" className="hover:text-[#e0a458] transition-colors">Full Menu Sheet</Link></li>
                <li><Link to="/menu" className="hover:text-[#e0a458] transition-colors">Photo Menu</Link></li>
                <li><Link to="/shelf-lab" className="hover:text-[#e0a458] transition-colors">Kitchen Lab</Link></li>
                <li><Link to="/ambience" className="hover:text-[#e0a458] transition-colors">Ambience</Link></li>
                <li><Link to="/story" className="hover:text-[#e0a458] transition-colors">Our Story</Link></li>
                <li><Link to="/gallery" className="hover:text-[#e0a458] transition-colors">Gallery</Link></li>
              </ul>
              <ul className="space-y-2">
                <li className="text-[11px] uppercase tracking-[0.18em] text-[#e0a458] font-semibold mb-2.5">
                  Guests
                </li>
                <li>
                  <Link to="/deals" className="inline-flex items-center gap-1.5 text-[#e0a458] hover:text-[#f4ede4] transition-colors">
                    <Gift className="w-3.5 h-3.5" />
                    <span>Digital Gift Cards</span>
                  </Link>
                </li>
                <li><Link to="/catering" className="hover:text-[#e0a458] transition-colors">Private Events</Link></li>
                <li><Link to="/track" className="hover:text-[#e0a458] transition-colors">Track Order</Link></li>
                <li><Link to="/locations" className="hover:text-[#e0a458] transition-colors">Locations</Link></li>
                <li><Link to="/how-it-works" className="hover:text-[#e0a458] transition-colors">Design Guide</Link></li>
              </ul>
            </div>

            {/* Seasonal Table List Box */}
            <div className="lg:col-span-4 space-y-3.5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#e0a458] font-semibold">
                Seasonal Table List
              </p>
              <h3 className="font-serif text-2xl text-[#f4ede4] leading-snug">
                Invitations for tasting menus &amp; rooftop evenings
              </h3>
              {newsletterDone ? (
                <p className="text-sm text-[#d7efe5] flex items-center gap-2 py-2">
                  <Check className="w-4 h-4 text-[#e0a458]" />
                  <span>You’re on the seasonal invitation list. Welcome!</span>
                </p>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <label htmlFor="vip-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="vip-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 min-w-0 px-3.5 py-2.5 rounded-lg bg-[#261d19] text-sm text-[#f4ede4] placeholder:text-[#a49282] focus:outline-none focus:ring-2 focus:ring-[#e0a458]/50"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#c87d4b] text-[#140f0d] hover:bg-[#e0a458] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
              <p className="text-xs text-[#a49282]">
                Local preview only — no external emails are sent.
              </p>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-10 pt-5 border-t border-[#e0a458]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#a49282]">
            <p>© {new Date().getFullYear()} Dastarkhwan &amp; Co. — {FLAGSHIP_LOCATION.address}</p>
            <div className="flex flex-wrap items-center gap-5">
              {Object.keys(LEGAL_COPY).map((title) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => setLegalTitle(title)}
                  className="hover:text-[#e0a458] transition-colors cursor-pointer"
                >
                  {title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Policy Modal */}
      <AnimatePresence>
        {legalTitle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={legalTitle}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLegalTitle(null)}
              className="fixed inset-0 bg-[#140f0d]/82"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-lg rounded-2xl bg-[#261d19] shadow-2xl p-7 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-3xl text-[#f4ede4]">{legalTitle}</h2>
                <button
                  type="button"
                  onClick={() => setLegalTitle(null)}
                  aria-label="Close policy dialog"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#a49282] hover:text-[#f4ede4] hover:bg-[#1a1412]/50 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#d6c5b3] leading-relaxed">
                {LEGAL_COPY[legalTitle]}
              </p>
              <button
                type="button"
                onClick={() => setLegalTitle(null)}
                className="px-5 py-2 rounded-lg text-xs font-semibold bg-[#c87d4b] text-[#140f0d] hover:bg-[#e0a458] transition-colors cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
