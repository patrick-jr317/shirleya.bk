/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  PieChart, 
  ShieldCheck, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Quote, 
  Menu, 
  X, 
  ChevronRight, 
  Mail, 
  Phone, 
  Linkedin, 
  Instagram,
  BarChart3,
  Calculator,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Components ---

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost', size?: 'sm' | 'md' | 'lg' }>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm',
      secondary: 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm',
      outline: 'border border-slate-200 bg-transparent hover:bg-slate-50 text-slate-900',
      ghost: 'bg-transparent hover:bg-slate-100 text-slate-600',
    };
    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg font-semibold',
    };
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

const Section = ({ children, className, id, dark = false }: { children: React.ReactNode, className?: string, id?: string, dark?: boolean }) => (
  <section id={id} className={cn('py-20 px-6 md:px-12 lg:px-24', dark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900', className)}>
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  </section>
);

const Card = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300', className)} {...props}>
    {children}
  </div>
);

// --- Layout ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Results', path: '/results' },
  ];

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12 lg:px-24 py-4',
      isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white">
            <BarChart3 size={24} />
          </div>
          <span className="hidden sm:inline">Shirley Andrew</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={cn(
                'text-sm font-medium transition-colors hover:text-teal-600',
                location.pathname === link.path ? 'text-teal-600' : 'text-slate-600'
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/book">
            <Button size="sm" variant="primary">Book Call</Button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-slate-600 hover:text-teal-600"
              >
                {link.name}
              </Link>
            ))}
            <Link to="/book" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full">Book Call</Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 text-slate-400 py-20 px-6 md:px-12 lg:px-24">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 text-white mb-6">
          <BarChart3 size={24} />
          <span className="text-xl font-bold">Shirley Andrew</span>
        </div>
        <p className="max-w-sm mb-8">
          Helping business owners stop guessing and start growing with clear financials and strategic guidance.
        </p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
          <a href="#" className="hover:text-white transition-colors"><Mail size={20} /></a>
        </div>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Quick Links</h4>
        <ul className="space-y-4 text-sm">
          <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
          <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
          <li><Link to="/about" className="hover:text-white transition-colors">About Shirley</Link></li>
          <li><Link to="/results" className="hover:text-white transition-colors">Results</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Contact</h4>
        <ul className="space-y-4 text-sm">
          <li className="flex items-center gap-2"><Mail size={16} /> hello@shirleyandrew.com</li>
          <li className="flex items-center gap-2"><Phone size={16} /> (555) 123-4567</li>
          <li>Based in Seattle, WA</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
      <p>© 2026 Shirley Andrew Financial. All rights reserved.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-white">Privacy Policy</a>
        <a href="#" className="hover:text-white">Terms of Service</a>
        <a href="#" className="hover:text-white">Disclaimer</a>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <main>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 lg:px-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Stop Guessing Your Numbers. <span className="text-teal-600">Start Running</span> Your Business With Clarity.
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-lg">
              Bookkeeping and fractional CFO services that give you clear financials, steady cash flow, and confident decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => navigate('/book')}>Book a Free Financial Clarity Call</Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/services')}>Learn More</Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/shirley/800/1000" 
                alt="Shirley Andrew" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">20+ Years Experience</p>
                  <p className="text-xs text-slate-500">Financial Strategy Expert</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pain Point Section */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Does This Sound Familiar?</h2>
          <p className="text-slate-500 italic">You’re not alone—and this is fixable.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            "You’re not sure if you’re actually profitable",
            "Cash flow feels unpredictable",
            "Your books are always behind",
            "You’re making decisions without real data"
          ].map((pain, i) => (
            <Card key={i} className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6">
                <X size={24} />
              </div>
              <p className="font-medium text-slate-700">{pain}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Solution Section */}
      <Section dark className="bg-slate-900">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">We Bring Clarity to Your Finances</h2>
          <p className="text-xl text-slate-400 mb-12">
            We turn messy, confusing numbers into clear, actionable insights so you can make confident business decisions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: "01", title: "Organize", desc: "Clean up and structure your data" },
              { step: "02", title: "Analyze", desc: "Identify trends and opportunities" },
              { step: "03", title: "Strategize", desc: "Plan for sustainable growth" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="text-4xl font-bold text-teal-500 mb-4 opacity-50">{item.step}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Services Snapshot */}
      <Section className="bg-slate-50">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Help</h2>
            <p className="text-slate-600 max-w-md">Tailored financial support to meet your business where it is today.</p>
          </div>
          <Link to="/services">
            <Button variant="outline">View All Services <ChevronRight size={16} className="ml-2" /></Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Bookkeeping", desc: "Accurate, up-to-date financials", icon: <Calculator /> },
            { title: "Cash Flow Management", desc: "Know what’s coming in and going out", icon: <TrendingUp /> },
            { title: "Fractional CFO", desc: "Strategic guidance for growth", icon: <Briefcase /> },
            { title: "Financial Reporting", desc: "Clear insights, not spreadsheets", icon: <PieChart /> }
          ].map((service, i) => (
            <Card key={i} className="group hover:border-teal-500/30 transition-colors">
              <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-slate-600 text-sm">{service.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Social Proof */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Business Owners</h2>
        </div>
        <div className="max-w-4xl mx-auto">
          <Card className="relative p-12 text-center">
            <Quote className="absolute top-8 left-8 text-teal-100" size={64} />
            <p className="text-2xl text-slate-700 italic mb-8 relative z-10">
              "Shirley completely transformed how I look at my business. I used to dread looking at my bank account, but now I have a clear roadmap for growth and total peace of mind."
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                <img src="https://picsum.photos/seed/person1/100/100" alt="Client" referrerPolicy="no-referrer" />
              </div>
              <div className="text-left">
                <p className="font-bold text-slate-900">Sarah Jenkins</p>
                <p className="text-sm text-slate-500">CEO, Bloom Creative Agency</p>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Process Section */}
      <Section className="bg-slate-50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Clear, Effective</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="absolute top-12 left-0 right-0 h-0.5 bg-slate-200 hidden md:block -z-0"></div>
          {[
            { step: "Step 1", title: "Book a Call", desc: "A quick 15-minute chat to see if we're a fit." },
            { step: "Step 2", title: "Get Financial Clarity", desc: "We'll review your books and identify gaps." },
            { step: "Step 3", title: "Grow with Confidence", desc: "Execute on a plan backed by real data." }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center relative z-10">
              <div className="w-12 h-12 bg-white border-2 border-teal-500 text-teal-600 rounded-full flex items-center justify-center font-bold mb-6 shadow-sm">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-slate-600 max-w-xs">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-16">
          <Button size="lg" onClick={() => navigate('/book')}>Book Your Call</Button>
        </div>
      </Section>

      {/* About Preview */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-block px-3 py-1 bg-teal-50 text-teal-600 text-xs font-bold uppercase tracking-widest rounded-full mb-6">Meet Shirley</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Your Partner in Financial Growth</h2>
            <div className="space-y-6 text-slate-600 mb-10">
              <p className="flex items-start gap-3"><CheckCircle2 className="text-teal-500 mt-1 flex-shrink-0" size={20} /> 20+ years of experience helping small businesses thrive.</p>
              <p className="flex items-start gap-3"><CheckCircle2 className="text-teal-500 mt-1 flex-shrink-0" size={20} /> Personalized approach that treats your business like my own.</p>
              <p className="flex items-start gap-3"><CheckCircle2 className="text-teal-500 mt-1 flex-shrink-0" size={20} /> Strategic guidance combined with hands-on support.</p>
            </div>
            <Link to="/about">
              <Button variant="outline">Learn More About Shirley</Button>
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
              <img 
                src="https://picsum.photos/seed/shirley2/800/800" 
                alt="Shirley at work" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-teal-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Take Control of Your Finances?</h2>
          <Button size="lg" className="bg-white text-teal-600 hover:bg-slate-50" onClick={() => navigate('/book')}>Book a Free Call</Button>
        </div>
      </section>
    </main>
  );
};

const ServicesPage = () => {
  const navigate = useNavigate();
  return (
    <main>
      <section className="pt-40 pb-20 px-6 md:px-12 lg:px-24 bg-slate-50 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">Financial Clarity at Every Stage</h1>
          <p className="text-xl text-slate-600 mb-10">Whether you're just starting or ready to scale, we have the expertise to guide you.</p>
          <Button size="lg" onClick={() => navigate('/book')}>Book a Call</Button>
        </div>
      </section>

      <Section>
        <div className="space-y-32">
          {[
            {
              title: "Bookkeeping",
              icon: <Calculator size={32} />,
              includes: ["Monthly reconciliation", "Accounts payable/receivable", "Financial statement prep", "Tax-ready books"],
              for: "Small businesses who need accurate data without the headache.",
              outcome: "Total peace of mind knowing your books are perfect every month."
            },
            {
              title: "Cash Flow Management",
              icon: <TrendingUp size={32} />,
              includes: ["Weekly cash forecasting", "Expense monitoring", "Burn rate analysis", "Growth planning"],
              for: "Growing companies who need to know exactly where their money is going.",
              outcome: "Never worry about making payroll or missing a growth opportunity again."
            },
            {
              title: "Fractional CFO",
              icon: <Briefcase size={32} />,
              includes: ["Strategic planning", "Profit optimization", "Budgeting & forecasting", "Decision support"],
              for: "Established businesses ready for high-level strategic guidance.",
              outcome: "A dedicated financial partner to help you navigate complex decisions."
            }
          ].map((service, i) => (
            <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className={cn(i % 2 === 1 ? 'lg:order-2' : '')}>
                <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-8">
                  {service.icon}
                </div>
                <h2 className="text-3xl font-bold mb-6">{service.title}</h2>
                <div className="space-y-4 mb-8">
                  {service.includes.map((item, j) => (
                    <div key={j} className="flex items-center gap-3 text-slate-600">
                      <CheckCircle2 size={18} className="text-teal-500" /> {item}
                    </div>
                  ))}
                </div>
                <div className="p-6 bg-slate-50 rounded-xl border-l-4 border-teal-500">
                  <p className="text-sm font-bold text-slate-900 mb-1">Who it's for:</p>
                  <p className="text-slate-600 text-sm mb-4">{service.for}</p>
                  <p className="text-sm font-bold text-teal-600 uppercase tracking-wider">{service.outcome}</p>
                </div>
              </div>
              <div className={cn(i % 2 === 1 ? 'lg:order-1' : '')}>
                <div className="aspect-video rounded-3xl overflow-hidden shadow-lg bg-slate-200">
                  <img src={`https://picsum.photos/seed/service${i}/800/600`} alt={service.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Pricing & Packages</h2>
          <p className="text-slate-600">Choose the level of support that fits your needs.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Starter", price: "500", features: ["Monthly Bookkeeping", "Basic Reports", "Email Support"] },
            { name: "Growth", price: "1,200", features: ["Full Bookkeeping", "Cash Flow Management", "Quarterly Strategy Call", "Priority Support"], popular: true },
            { name: "CFO", price: "2,500", features: ["Fractional CFO Services", "Strategic Planning", "Monthly Strategy Call", "Unlimited Support"] }
          ].map((tier, i) => (
            <Card key={i} className={cn('relative flex flex-col', tier.popular ? 'border-teal-500 ring-1 ring-teal-500' : '')}>
              {tier.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-500 text-white px-4 py-1 rounded-full text-xs font-bold">Most Popular</div>}
              <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
              <div className="mb-8">
                <span className="text-4xl font-bold text-slate-900">${tier.price}</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle2 size={16} className="text-teal-500" /> {f}
                  </li>
                ))}
              </ul>
              <Button variant={tier.popular ? 'primary' : 'outline'} className="w-full" onClick={() => navigate('/book')}>Get Started</Button>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
};

const AboutPage = () => {
  const navigate = useNavigate();
  return (
    <main>
      <section className="pt-40 pb-20 px-6 md:px-12 lg:px-24 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-8">Helping Business Owners Understand Their Numbers for 20+ Years</h1>
          <p className="text-xl text-slate-400">I believe that every business owner deserves to feel confident and in control of their financial future.</p>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/seed/shirley3/800/1000" alt="Shirley Andrew" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-8">The Story Behind the Numbers</h2>
            <div className="space-y-6 text-slate-600 text-lg">
              <p>
                I started my career in corporate finance, but I quickly realized that my true passion was helping small business owners. I saw too many brilliant entrepreneurs struggling because they didn't have a clear picture of their finances.
              </p>
              <p>
                For the past two decades, I've dedicated myself to bridging that gap. I don't just provide spreadsheets; I provide the clarity and confidence needed to make big moves.
              </p>
              <p>
                My approach is simple: I treat your business like it's my own. I'm not just your bookkeeper; I'm your strategic partner.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Our Values & Approach</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Clarity", desc: "No jargon. No confusion. Just clear insights you can actually use.", icon: <PieChart /> },
            { title: "Simplicity", desc: "We streamline your processes so you can focus on what you love.", icon: <CheckCircle2 /> },
            { title: "Partnership", desc: "We're in this together. Your success is our primary metric.", icon: <Briefcase /> }
          ].map((v, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-white text-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                {v.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{v.title}</h3>
              <p className="text-slate-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Credentials & Tools</h2>
          <div className="flex flex-wrap justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all">
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">QBO</div>
              <p className="text-xs font-bold uppercase">QuickBooks Pro</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">XERO</div>
              <p className="text-xs font-bold uppercase">Xero Certified</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">AICPA</div>
              <p className="text-xs font-bold uppercase">AICPA Member</p>
            </div>
          </div>
        </div>
      </Section>

      <section className="py-24 px-6 md:px-12 lg:px-24 bg-teal-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">Ready to Work Together?</h2>
          <Button size="lg" className="bg-white text-teal-600 hover:bg-slate-50" onClick={() => navigate('/book')}>Book a Call</Button>
        </div>
      </section>
    </main>
  );
};

const ResultsPage = () => {
  const navigate = useNavigate();
  return (
    <main>
      <section className="pt-40 pb-20 px-6 md:px-12 lg:px-24 bg-slate-50 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">Real Results for Real Businesses</h1>
          <p className="text-xl text-slate-600 mb-10">See how we've helped our clients find clarity and achieve sustainable growth.</p>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            {
              client: "E-commerce Startup",
              problem: "Rapid growth led to messy books and zero visibility into profitability per product.",
              solution: "Implemented inventory tracking and SKU-level profitability reporting.",
              result: "Identified top 20% of products driving 80% of profit; increased net margin by 15% in 6 months."
            },
            {
              client: "Professional Services Firm",
              problem: "Cash flow was a roller coaster, making it impossible to hire needed staff.",
              solution: "Developed a 13-week cash forecast and optimized accounts receivable process.",
              result: "Reduced AR days from 45 to 18; stabilized cash flow to allow for 3 new hires."
            },
            {
              client: "Local Manufacturing Co.",
              problem: "Operating blindly without a budget or long-term financial plan.",
              solution: "Fractional CFO engagement to build a 3-year strategic financial roadmap.",
              result: "Secured $500k in expansion funding based on clear, professional financial projections."
            },
            {
              client: "SaaS Platform",
              problem: "High churn and high CAC were threatening the company's runway.",
              solution: "Detailed unit economic analysis and pricing strategy overhaul.",
              result: "Improved LTV/CAC ratio from 1.5 to 4.2; extended runway by 12 months."
            }
          ].map((caseStudy, i) => (
            <Card key={i} className="flex flex-col">
              <div className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4">{caseStudy.client}</div>
              <h3 className="text-2xl font-bold mb-6">Case Study #{i + 1}</h3>
              <div className="space-y-6 flex-grow">
                <div>
                  <p className="text-sm font-bold text-slate-900 mb-1">The Problem:</p>
                  <p className="text-slate-600">{caseStudy.problem}</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 mb-1">The Solution:</p>
                  <p className="text-slate-600">{caseStudy.solution}</p>
                </div>
                <div className="p-4 bg-teal-50 rounded-lg border border-teal-100">
                  <p className="text-sm font-bold text-teal-700 mb-1">The Result:</p>
                  <p className="text-teal-900 font-medium">{caseStudy.result}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-20">
          <Button size="lg" onClick={() => navigate('/book')}>Get Results Like These</Button>
        </div>
      </Section>
    </main>
  );
};

const BookCallPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="pt-40 pb-20 px-6 md:px-12 lg:px-24 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">Let’s Get You Financial Clarity</h1>
            <p className="text-xl text-slate-600 mb-12">Book a free 15-minute Financial Clarity Call to discuss your challenges and see how we can help.</p>
            
            <div className="space-y-8">
              <h2 className="text-xl font-bold text-slate-900">What we'll cover:</h2>
              {[
                "Understand your current numbers",
                "Identify gaps in your financial processes",
                "Get clear next steps for your business"
              ].map((benefit, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 size={14} />
                  </div>
                  <p className="text-slate-700 font-medium">{benefit}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 p-8 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-slate-500 italic mb-4">"No pressure. Just clarity."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                  <img src="https://picsum.photos/seed/shirley/100/100" alt="Shirley" referrerPolicy="no-referrer" />
                </div>
                <p className="font-bold text-slate-900">— Shirley Andrew</p>
              </div>
            </div>
          </div>

          <div>
            <Card className="p-8 md:p-10">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h2 className="text-2xl font-bold mb-4">Request Received!</h2>
                  <p className="text-slate-600 mb-8">I'll reach out within 24 hours to schedule our call. Looking forward to it!</p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>Back to Form</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Name</label>
                      <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all" placeholder="Jane Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Email</label>
                      <input required type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all" placeholder="jane@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Annual Revenue Range</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all">
                      <option>$0 - $100k</option>
                      <option>$100k - $500k</option>
                      <option>$500k - $1M</option>
                      <option>$1M+</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Biggest Financial Challenge</label>
                    <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all h-32" placeholder="Tell me what's on your mind..."></textarea>
                  </div>
                  <div className="pt-4">
                    <Button type="submit" className="w-full" size="lg">Request My Clarity Call</Button>
                  </div>
                  <p className="text-center text-xs text-slate-400 mt-4">
                    By submitting this form, you agree to our privacy policy.
                  </p>
                </form>
              )}
            </Card>

            {/* Mock Calendar */}
            {!submitted && (
              <div className="mt-8 p-6 bg-slate-100 rounded-2xl border border-dashed border-slate-300 text-center">
                <Calendar className="mx-auto text-slate-400 mb-2" size={24} />
                <p className="text-sm text-slate-500 font-medium">Calendar integration would appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

// --- Main App ---

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white font-sans selection:bg-teal-100 selection:text-teal-900">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/book" element={<BookCallPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
