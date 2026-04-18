import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Clock, DollarSign,
  GraduationCap, Heart, Home, Laptop, MessageCircle, Phone, Shield,
  Sparkles, Star, TrendingUp, Users, Zap, Award, BookOpen, Globe,
  Briefcase, UserCheck, Timer, BadgeCheck, ArrowUpRight, Menu, X,
  IndianRupee, Send, Lock, Smartphone, Target, Gift, Rocket, Layers
} from "lucide-react";

const TG = "https://t.me/Shruti2622";

/* ─── data arrays ─── */
const trustStrip = [
  { icon: Shield, t: "Free to Join" },
  { icon: Lock, t: "No Hidden Charges" },
  { icon: BookOpen, t: "Beginner Friendly" },
  { icon: Clock, t: "Flexible Schedule" },
  { icon: Send, t: "Telegram Support" },
  { icon: Zap, t: "Fast Onboarding" },
];

const features = [
  { icon: Shield, title: "No Investment Required", desc: "Join completely free — no fees, no deposits, no hidden costs at any stage." },
  { icon: IndianRupee, title: "Earn ₹300–₹1000 Per Referral", desc: "Each successful referral earns you a reward. The more you refer, the more you earn." },
  { icon: Globe, title: "Work Anytime, Anywhere", desc: "No fixed hours. Work from your phone or laptop, from any location that suits you." },
  { icon: GraduationCap, title: "Full Training & Support", desc: "Step-by-step guidance and mentorship to help you get started from day one." },
  { icon: Sparkles, title: "Beginner-Friendly System", desc: "Designed for people with zero experience. Simple process, clear instructions." },
  { icon: TrendingUp, title: "Unlimited Earning Potential", desc: "No cap on referrals. Your effort determines your earning — grow at your pace." },
];

const extraValue = [
  { icon: CheckCircle2, t: "Simple and transparent process" },
  { icon: Zap, t: "Fast onboarding through Telegram" },
  { icon: Sparkles, t: "Easy to start even for complete beginners" },
  { icon: Smartphone, t: "Mobile-friendly workflow" },
  { icon: Heart, t: "Helpful support and guidance" },
  { icon: Send, t: "Easy-to-share referral model" },
  { icon: Users, t: "Great for students, homemakers & freelancers" },
  { icon: BookOpen, t: "No technical skills required" },
  { icon: Home, t: "Can be managed entirely from home" },
  { icon: Clock, t: "Flexible daily routine compatibility" },
];

const steps = [
  { num: "01", icon: Target, title: "Click Apply Now", desc: "Tap the Apply button on this page to begin your journey." },
  { num: "02", icon: Send, title: "Join Telegram", desc: "You'll be redirected to our Telegram channel for onboarding." },
  { num: "03", icon: Layers, title: "Get Referral System", desc: "Receive your unique referral setup with full training and guidance." },
  { num: "04", icon: IndianRupee, title: "Start Earning", desc: "Share your referral link and earn ₹300–₹1000 per successful referral." },
];

const eligibility = [
  { icon: UserCheck, title: "18+ Age", desc: "Must be 18 years or older" },
  { icon: GraduationCap, title: "Min. 10th Pass", desc: "Basic education is sufficient" },
  { icon: Globe, title: "Hindi / English", desc: "Communicate in either language" },
  { icon: Laptop, title: "No Tech Skills", desc: "Zero technical knowledge needed" },
];

const earnings = [
  { refs: 5, low: 1500, high: 5000, label: "Part-Time Start" },
  { refs: 10, low: 3000, high: 10000, label: "Consistent Effort" },
  { refs: 20, low: 6000, high: 20000, label: "Dedicated Work" },
];

const audience = [
  { icon: GraduationCap, title: "Students", desc: "Earn while you learn" },
  { icon: Home, title: "Homemakers", desc: "Flexible income from home" },
  { icon: Laptop, title: "Freelancers", desc: "Add a revenue stream" },
  { icon: Clock, title: "Part-Time Workers", desc: "Fits any schedule" },
  { icon: Briefcase, title: "Job Seekers", desc: "Earn while you search" },
  { icon: Heart, title: "Side Income Seekers", desc: "Simple extra earnings" },
];

const testimonials = [
  { name: "Priya Sharma", location: "Delhi", text: "I was skeptical at first, but the training made everything clear. Within the first week I understood the process and started referring. The support team on Telegram is genuinely helpful.", stars: 5 },
  { name: "Rahul Patil", location: "Pune", text: "As a college student, I needed something flexible. This fits perfectly around my classes. The process is straightforward and I appreciate that there were no hidden fees.", stars: 5 },
  { name: "Meena Krishnan", location: "Chennai", text: "I'm a homemaker and was looking for something I could do from my phone. The referral system is simple to understand and the support group keeps me motivated.", stars: 4 },
];

const faqs = [
  { q: "Is there any joining fee?", a: "No. Joining is completely free. There are no charges at any stage — no registration fee, no deposit, no hidden costs." },
  { q: "Do I need previous experience?", a: "Not at all. This is designed for beginners. You'll receive step-by-step training after joining." },
  { q: "Is training provided?", a: "Yes. Full training and guidance is provided through Telegram after you join. You'll be walked through every step." },
  { q: "How will I start after joining?", a: "After clicking the join button, you'll connect on Telegram where you'll receive onboarding instructions and your referral setup." },
  { q: "Who can apply?", a: "Anyone aged 18+ with basic education (10th pass or above) who can communicate in Hindi or English." },
  { q: "Is this beginner friendly?", a: "Absolutely. The system is built for people with no prior experience. Everything is explained in simple, clear steps." },
  { q: "How do I connect after clicking join?", a: "You'll be taken to Telegram where you can message directly and receive guidance to get started." },
  { q: "Can I do this from mobile?", a: "Yes. Everything can be managed from your smartphone — no laptop or computer required." },
  { q: "How much can I earn?", a: "You can earn ₹300–₹1000 per successful referral. Actual earnings depend on your effort, consistency, and successful referrals." },
  { q: "Is there any fixed salary?", a: "No, this is not a salaried position. It's a referral-based earning opportunity where your income depends on your performance and effort." },
];

/* ─── reusable components ─── */
const Section = ({ children, className = "", id }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      {children}
    </motion.section>
  );
};

const CTA = ({ text = "Apply Now", secondary, className = "" }) => (
  <a href={TG} target="_blank" rel="noopener noreferrer">
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`group inline-flex items-center gap-2 font-semibold transition-all duration-300 ${
        secondary
          ? "px-6 py-3 rounded-xl border border-white/20 bg-white/5 text-white hover:bg-white/10 backdrop-blur-sm"
          : "px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-gray-950 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:brightness-110"
      } ${className}`}
    >
      {text}
      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
    </motion.button>
  </a>
);

const Badge = ({ children, className = "" }) => (
  <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border backdrop-blur-md ${className}`}>
    {children}
  </span>
);

const GlassCard = ({ children, className = "", hover = true }) => (
  <motion.div
    whileHover={hover ? { y: -4, scale: 1.01 } : {}}
    className={`relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 shadow-xl transition-shadow hover:shadow-2xl hover:border-white/20 ${className}`}
  >
    {children}
  </motion.div>
);

const SectionHeader = ({ badge, title, subtitle }) => (
  <div className="text-center mb-14 max-w-2xl mx-auto">
    {badge && <Badge className="border-emerald-400/30 text-emerald-300 bg-emerald-500/10 mb-4">{badge}</Badge>}
    <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight mt-3">{title}</h2>
    {subtitle && <p className="mt-4 text-base text-gray-400 leading-relaxed">{subtitle}</p>}
  </div>
);

const FAQItem = ({ q, a, open, toggle }) => (
  <motion.div layout className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02] backdrop-blur-sm">
    <button onClick={toggle} className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.03] transition-colors">
      <span className="font-medium text-white pr-4">{q}</span>
      {open ? <ChevronUp size={20} className="text-emerald-400 shrink-0" /> : <ChevronDown size={20} className="text-gray-500 shrink-0" />}
    </button>
    <AnimatePresence>
      {open && (
        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
          <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

/* ─── main ─── */
export default function WorkFromHomeLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(null);
  const [seatCount] = useState(37);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navLinks = [
    { label: "Benefits", to: "#benefits" },
    { label: "How It Works", to: "#how" },
    { label: "Eligibility", to: "#eligibility" },
    { label: "FAQs", to: "#faq" },
  ];

  return (
    <div className="relative min-h-screen bg-gray-950 text-white overflow-x-hidden scroll-smooth" style={{ fontFamily: "'DM Sans', 'Satoshi', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />

      {/* BG effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-teal-500/8 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px]" />
      </div>

      {/* ─── NAVBAR ─── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-gray-950/70 backdrop-blur-2xl border-b border-white/5 shadow-xl" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16 sm:h-[72px]">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Home size={16} className="text-gray-950" />
            </div>
            <span className="text-lg font-bold tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>WorkFromHome</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(l => (
              <a key={l.label} href={l.to} className="text-sm text-gray-400 hover:text-white transition-colors">{l.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <CTA text="Join Telegram" className="hidden sm:inline-flex !py-2.5 !px-5 !text-sm" />
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-gray-400 hover:text-white">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="md:hidden overflow-hidden bg-gray-950/95 backdrop-blur-2xl border-b border-white/5">
              <div className="px-5 py-4 flex flex-col gap-3">
                {navLinks.map(l => (
                  <a key={l.label} href={l.to} onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-white py-2">{l.label}</a>
                ))}
                <CTA text="Join Telegram" className="w-full justify-center mt-2" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex flex-wrap gap-2.5 mb-6">
              <Badge className="border-amber-400/30 text-amber-300 bg-amber-500/10">
                <Timer size={13} /> Limited Slots Available
              </Badge>
              <Badge className="border-emerald-400/30 text-emerald-300 bg-emerald-500/10">
                <Shield size={13} /> No Investment Required
              </Badge>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              No Investment{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                Work From Home
              </span>{" "}
              Opportunity
            </h1>
            <p className="mt-5 text-lg text-gray-400 leading-relaxed max-w-xl">
              Start earning from home through a simple, guided referral-based system. Get full training, dedicated support, and a transparent process — no experience needed.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
              <IndianRupee size={18} className="text-emerald-400" />
              <span className="text-emerald-300 font-semibold text-lg">₹300 – ₹1,000</span>
              <span className="text-gray-400 text-sm">per referral</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTA text="Apply Now" />
              <CTA text="Join on Telegram" secondary />
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {["Free Training", "Beginner Friendly", "Flexible Timing", "No Hidden Charges"].map(t => (
                <div key={t} className="flex items-center gap-2 text-sm text-gray-400">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  {t}
                </div>
              ))}
            </div>
          </motion.div>

          {/* hero visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* main dashboard card */}
              <GlassCard hover={false} className="!p-8">
                <div className="text-sm text-gray-400 mb-1">Your Earnings Dashboard</div>
                <div className="text-3xl font-bold text-white" style={{ fontFamily: "'Space Grotesk'" }}>₹12,400</div>
                <div className="text-sm text-emerald-400 flex items-center gap-1 mt-1"><TrendingUp size={14} /> This month</div>
                <div className="mt-6 h-24 flex items-end gap-2">
                  {[35, 50, 40, 65, 80, 55, 90].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 0.5 + i * 0.08, duration: 0.6 }}
                      className="flex-1 rounded-md bg-gradient-to-t from-emerald-500/60 to-emerald-400/20"
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-gray-500">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => <span key={d}>{d}</span>)}
                </div>
              </GlassCard>

              {/* floating cards */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-6 -right-6"
              >
                <GlassCard hover={false} className="!p-4 !rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <Users size={14} className="text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">People Joined</div>
                      <div className="text-sm font-bold text-white">2,847+</div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-8"
              >
                <GlassCard hover={false} className="!p-4 !rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                      <Timer size={14} className="text-amber-400" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">Seats Left</div>
                      <div className="text-sm font-bold text-amber-300">{seatCount} remaining</div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-1/2 -left-12"
              >
                <GlassCard hover={false} className="!p-3 !rounded-xl">
                  <div className="flex items-center gap-2">
                    <BadgeCheck size={16} className="text-emerald-400" />
                    <span className="text-xs text-white font-medium">Free Onboarding</span>
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── TRUST STRIP ─── */}
      <Section className="py-6 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm py-5 px-6">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {trustStrip.map(({ icon: Icon, t }) => (
                <div key={t} className="flex items-center gap-2 text-sm text-gray-400">
                  <Icon size={15} className="text-emerald-400/70" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ─── FEATURES ─── */}
      <Section id="benefits" className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Benefits" title="Why Choose This Opportunity" subtitle="A transparent, guided system designed to help you earn from home — with zero upfront investment and full support." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <GlassCard className="h-full">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-400/10 flex items-center justify-center mb-4">
                    <f.icon size={20} className="text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <CTA text="Start Earning Today" />
          </div>
        </div>
      </Section>

      {/* ─── EXTRA VALUE ─── */}
      <Section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Why People Love It" title="Designed for Simplicity & Flexibility" subtitle="Everything about this opportunity is built to be accessible, transparent, and easy to follow." />
          <div className="grid sm:grid-cols-2 gap-3 max-w-4xl mx-auto">
            {extraValue.map((item, i) => (
              <motion.div
                key={item.t}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 px-5 py-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
              >
                <item.icon size={18} className="text-emerald-400 shrink-0" />
                <span className="text-sm text-gray-300">{item.t}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── HOW IT WORKS ─── */}
      <Section id="how" className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Process" title="How It Works" subtitle="Four simple steps to get started — no complicated setup, no technical knowledge required." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {steps.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                <GlassCard className="h-full text-center relative overflow-visible">
                  <div className="text-4xl font-bold text-emerald-500/15 absolute top-3 right-4" style={{ fontFamily: "'Space Grotesk'" }}>{s.num}</div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-400/10 flex items-center justify-center mx-auto mb-4">
                    <s.icon size={22} className="text-emerald-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                  {i < 3 && (
                    <div className="hidden lg:block absolute -right-5 top-1/2 -translate-y-1/2 text-gray-600/50 z-10">
                      <ArrowRight size={20} />
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <CTA text="Apply Now" />
          </div>
        </div>
      </Section>

      {/* ─── ELIGIBILITY ─── */}
      <Section id="eligibility" className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Eligibility" title="Who Can Apply" subtitle="Simple requirements — most people already qualify." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {eligibility.map((e, i) => (
              <motion.div key={e.title} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <GlassCard className="text-center h-full">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                    <e.icon size={22} className="text-emerald-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">{e.title}</h3>
                  <p className="text-xs text-gray-500">{e.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── EARNINGS ─── */}
      <Section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Earnings" title="Earning Potential" subtitle="Your earnings grow with your effort. Here's an illustrative breakdown based on successful referrals." />
          <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {earnings.map((e, i) => (
              <motion.div key={e.refs} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <GlassCard className={`text-center h-full ${i === 2 ? "border-emerald-400/20 bg-emerald-500/[0.04]" : ""}`}>
                  {i === 2 && <Badge className="border-emerald-400/30 text-emerald-300 bg-emerald-500/10 mb-3 text-[10px]">Best Effort</Badge>}
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{e.label}</div>
                  <div className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Space Grotesk'" }}>{e.refs} Referrals</div>
                  <div className="text-emerald-400 font-semibold text-lg">₹{e.low.toLocaleString()} – ₹{e.high.toLocaleString()}</div>
                  <div className="text-[11px] text-gray-500 mt-2">Estimated range per month</div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-6 max-w-lg mx-auto">
            Earnings are illustrative and depend on successful referrals, individual effort, and participation. Results vary from person to person.
          </p>
          <div className="text-center mt-8">
            <CTA text="Claim Your Spot" />
          </div>
        </div>
      </Section>

      {/* ─── AUDIENCE ─── */}
      <Section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="For You" title="Who Is This For?" subtitle="This opportunity is open to a wide range of people looking for flexible, home-based income." />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {audience.map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <GlassCard className="text-center h-full !p-5">
                  <a.icon size={24} className="text-emerald-400 mx-auto mb-2" />
                  <h3 className="text-sm font-semibold text-white mb-1">{a.title}</h3>
                  <p className="text-xs text-gray-500">{a.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── TESTIMONIALS ─── */}
      <Section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Testimonials" title="What Our Members Say" subtitle="Real experiences from people who joined and started their earning journey." />
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <GlassCard className="h-full flex flex-col">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: 5 }, (_, si) => (
                      <Star key={si} size={14} className={si < t.stars ? "text-amber-400 fill-amber-400" : "text-gray-700"} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed flex-1 mb-4">"{t.text}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500/30 to-teal-500/20 flex items-center justify-center text-sm font-bold text-emerald-400">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white flex items-center gap-1.5">
                        {t.name}
                        <BadgeCheck size={13} className="text-emerald-400" />
                      </div>
                      <div className="text-xs text-gray-500">{t.location}</div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── FAQ ─── */}
      <Section id="faq" className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="FAQs" title="Frequently Asked Questions" subtitle="Clear answers to common questions about this opportunity." />
          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            {faqs.map((f, i) => (
              <FAQItem key={i} q={f.q} a={f.a} open={openFAQ === i} toggle={() => setOpenFAQ(openFAQ === i ? null : i)} />
            ))}
          </div>
        </div>
      </Section>

      {/* ─── URGENCY ─── */}
      <Section className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto rounded-3xl border border-amber-400/15 bg-gradient-to-b from-amber-500/[0.06] to-transparent backdrop-blur-xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-amber-500/10 rounded-full blur-[80px]" />
            <Badge className="border-amber-400/30 text-amber-300 bg-amber-500/10 mb-5 relative">
              <Timer size={13} /> Limited Seats Available
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 relative" style={{ fontFamily: "'Space Grotesk'" }}>
              Only {seatCount} Spots Remaining
            </h2>
            <p className="text-gray-400 mb-3 max-w-lg mx-auto relative">
              We onboard a limited number of new members to ensure everyone receives proper training and support. Don't miss your spot.
            </p>
            <div className="flex justify-center gap-4 mb-8 relative">
              {[seatCount, "Limited", "Closing Soon"].map((v, i) => (
                <div key={i} className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className={`text-xl font-bold ${i === 0 ? "text-amber-400" : "text-white"}`} style={{ fontFamily: "'Space Grotesk'" }}>{v}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{["Seats Left", "Batch Size", "Status"][i]}</div>
                </div>
              ))}
            </div>
            <CTA text="Claim Your Spot Now" className="relative" />
          </div>
        </div>
      </Section>

      {/* ─── FINAL CTA ─── */}
      <Section className="py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto text-center relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[300px] bg-emerald-500/10 rounded-full blur-[120px]" />
          </div>
          <Badge className="border-emerald-400/30 text-emerald-300 bg-emerald-500/10 mb-5 relative">
            <Rocket size={13} /> Get Started Today
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 relative" style={{ fontFamily: "'Space Grotesk'" }}>
            Ready to Start Your{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Earning Journey</span>?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-4 relative">
            Join thousands of people who are already earning from home with a simple, guided referral system. No investment, full training, complete support.
          </p>
          <p className="text-sm text-gray-500 mb-8 relative">Limited seats available — get started today with guidance and support.</p>
          <div className="flex flex-wrap gap-3 justify-center relative">
            <CTA text="Join Now — It's Free" />
            <CTA text="Join on Telegram" secondary />
          </div>
          <div className="flex justify-center gap-6 mt-8 relative">
            {["Free Training", "Full Support", "No Hidden Charges"].map(t => (
              <div key={t} className="flex items-center gap-1.5 text-xs text-gray-500">
                <CheckCircle2 size={13} className="text-emerald-500/60" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/5 py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                <Home size={14} className="text-gray-950" />
              </div>
              <span className="font-bold text-sm" style={{ fontFamily: "'Space Grotesk'" }}>WorkFromHome</span>
            </div>
            <CTA text="Join Telegram" className="!py-2 !px-5 !text-sm" />
          </div>
          <p className="text-xs text-gray-600 text-center mt-8 max-w-2xl mx-auto leading-relaxed">
            This is a referral-based earning opportunity. Earnings depend on successful referrals, participation, and individual effort. This is not a job offer, salary-based employment, or guaranteed income program. Results vary based on individual performance.
          </p>
          <p className="text-xs text-gray-700 text-center mt-4">© {new Date().getFullYear()} WorkFromHome. All rights reserved.</p>
        </div>
      </footer>

      {/* ─── STICKY MOBILE CTA ─── */}
      <div className="fixed bottom-0 left-0 right-0 sm:hidden z-50 p-3 bg-gray-950/80 backdrop-blur-2xl border-t border-white/5">
        <a href={TG} target="_blank" rel="noopener noreferrer" className="w-full">
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-gray-950 font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25"
          >
            Join Now — Claim Your Spot
            <ArrowRight size={18} />
          </motion.button>
        </a>
      </div>

      {/* bottom spacer for mobile sticky */}
      <div className="h-16 sm:hidden" />
    </div>
  );
}
