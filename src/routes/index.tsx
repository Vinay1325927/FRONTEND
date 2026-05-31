import { createFileRoute } from "@tanstack/react-router";
import {
  ShoppingCart, Users, BarChart3, BellRing, Package, DatabaseBackup,
  ArrowRight, Check, Sparkles, TrendingUp, Clock, Wallet, ShieldCheck, LineChart,
  Menu, X,
} from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Business Manager — All-in-One Business Platform" },
      { name: "description", content: "All-in-one business management: sales, customers, inventory, analytics, payment reminders, and secure backups." },
      { property: "og:title", content: "Business Manager — All-in-One Business Platform" },

      { property: "og:description", content: "Manage sales, customers, inventory, reminders, analytics, and payments in one powerful platform." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" },
    ],
  }),
  component: Landing,
});

const APP_URL = "https://www.aiinfralabs.in/app";

const features = [
  {
    icon: ShoppingCart, title: "Sales Management",
    desc: "Record sales in seconds and keep your revenue crystal clear.",
    points: ["Add new sales easily", "Track buying price, selling price & profit", "Manage pending payments", "New & existing customer support", "Payment methods and notes"],
  },
  {
    icon: Users, title: "Customer Management",
    desc: "Build relationships with rich customer profiles and history.",
    points: ["Customer details & purchase history", "Track pending balances", "Categorize loyal / premium customers", "Quick customer analytics"],
  },
  {
    icon: BarChart3, title: "Analytics Dashboard",
    desc: "Beautiful insights that turn data into better decisions.",
    points: ["Revenue tracking", "Profit overview", "Monthly sales analytics", "Revenue by category", "Payment method insights", "Top customer tracking"],
  },
  {
    icon: BellRing, title: "Payment Reminders",
    desc: "Never chase a payment again — automated and effortless.",
    points: ["Auto-track overdue payments", "Pending customers at a glance", "Send WhatsApp reminders", "Mark payments completed"],
  },
  {
    icon: Package, title: "Inventory Management",
    desc: "Always know what's in stock, what's selling, and what's not.",
    points: ["Stock items & categories", "Track inventory value", "Low stock alerts", "Out-of-stock monitoring", "Vendor management"],
  },
  {
    icon: DatabaseBackup, title: "Backup & Restore",
    desc: "Your business data — protected, portable, and yours.",
    points: ["Download CSV backups", "Restore data securely", "Protect business records"],
  },
];

const benefits = [
  { icon: Clock, title: "Save Time", desc: "Automate repetitive tasks and reclaim hours every week." },
  { icon: TrendingUp, title: "Track Profits", desc: "Real-time profit visibility on every sale you make." },
  { icon: Users, title: "Manage Customers", desc: "Build loyalty with organized customer relationships." },
  { icon: Wallet, title: "Reduce Missed Payments", desc: "Automated reminders keep cash flowing." },
  { icon: LineChart, title: "Smarter Decisions", desc: "Dashboards that surface what actually matters." },
  { icon: ShieldCheck, title: "Organized Sales", desc: "Every transaction logged, searchable, secure." },
];

function Landing() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navbar */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "glass shadow-card" : "bg-transparent"}`}>
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg">
            <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            Business Manager
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#benefits" className="hover:text-foreground transition">Benefits</a>
            <a href="#workflow" className="hover:text-foreground transition">Workflow</a>
            <a href="#cta" className="hover:text-foreground transition">Get Started</a>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <a href={APP_URL} className="text-sm text-muted-foreground hover:text-foreground transition">Live Demo</a>
            <a href={APP_URL} className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold shadow-glow hover:scale-105 transition">
              Get Started <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <button className="md:hidden text-foreground" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
        {menuOpen && (
          <div className="md:hidden glass border-t border-border px-6 py-4 flex flex-col gap-4 text-sm">
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#benefits" onClick={() => setMenuOpen(false)}>Benefits</a>
            <a href="#workflow" onClick={() => setMenuOpen(false)}>Workflow</a>
            <a href={APP_URL} className="bg-gradient-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold text-center">Get Started</a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative pt-36 pb-24 md:pt-44 md:pb-32 bg-gradient-hero">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-glow-pulse" />
        <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl animate-glow-pulse" />

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-muted-foreground mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-primary animate-glow-pulse" />
            Built for modern business owners
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-up">
            Run your entire business <br className="hidden md:block" />

            <span className="text-gradient-primary">from one dashboard.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Manage sales, customers, inventory, reminders, analytics, and payments in one powerful platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <a href={APP_URL} className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-7 py-3.5 rounded-xl font-semibold shadow-glow hover:scale-105 transition">
              Get Started <ArrowRight className="w-4 h-4" />
            </a>
            <a href={APP_URL} className="inline-flex items-center gap-2 glass px-7 py-3.5 rounded-xl font-semibold hover:bg-surface-elevated transition">
              Live Demo
            </a>
          </div>

          {/* Dashboard preview */}
          <div className="mt-20 relative animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-2xl rounded-3xl" />
            <div className="relative glass rounded-2xl p-4 md:p-6 shadow-elevated">
              <div className="flex items-center gap-2 mb-4 px-2">
                <div className="w-3 h-3 rounded-full bg-destructive/70" />
                <div className="w-3 h-3 rounded-full bg-chart-4 bg-yellow-400/80" />
                <div className="w-3 h-3 rounded-full bg-green-400/70" />
                <div className="ml-3 text-xs text-muted-foreground">businessmanager.app/dashboard</div>
              </div>
              <DashboardPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { v: "6+", l: "Powerful Modules" },
            { v: "24/7", l: "Data Backup" },
            { v: "100%", l: "Mobile Friendly" },
            { v: "1-Click", l: "WhatsApp Reminders" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-3xl md:text-4xl font-display font-bold text-gradient-primary">{s.v}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 md:py-32 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <div className="inline-block text-xs font-semibold text-primary uppercase tracking-widest mb-3">Everything you need</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">One platform. Every feature your business needs.</h2>
            <p className="text-muted-foreground text-lg">From the first sale to a year of analytics — Business Manager handles it all.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="group relative bg-gradient-card border border-border rounded-2xl p-7 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-10 transition" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 shadow-glow">
                    <f.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                  <p className="text-muted-foreground text-sm mb-5">{f.desc}</p>
                  <ul className="space-y-2">
                    {f.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="text-foreground/90">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="py-24 md:py-32 bg-surface/40 border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block text-xs font-semibold text-primary uppercase tracking-widest mb-3">Simple workflow</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">From sale to insight — in 4 steps.</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: "01", t: "Record a Sale", d: "Add customer, product, and payment in seconds." },
              { n: "02", t: "Track Inventory", d: "Stock updates automatically with every transaction." },
              { n: "03", t: "Get Insights", d: "Live dashboards reveal profits, trends, and top customers." },
              { n: "04", t: "Stay on Top", d: "Send reminders, run backups, and grow with confidence." },
            ].map((s) => (
              <div key={s.n} className="relative bg-gradient-card border border-border rounded-2xl p-6">
                <div className="text-5xl font-display font-bold text-gradient-primary mb-4">{s.n}</div>
                <h3 className="font-bold text-lg mb-2">{s.t}</h3>
                <p className="text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <div className="inline-block text-xs font-semibold text-primary uppercase tracking-widest mb-3">Why business owners love it</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Built to grow your business.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="flex gap-4 p-6 rounded-2xl glass hover:bg-surface-elevated transition">
                <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                  <b.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">{b.title}</h3>
                  <p className="text-sm text-muted-foreground">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-24 md:py-32 relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative rounded-3xl bg-gradient-card border border-border p-10 md:p-16 text-center overflow-hidden shadow-elevated">
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-primary/20 blur-3xl" />
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Ready to take control of your business?</h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">Join business owners who run smarter, sell more, and save hours every week.</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={APP_URL} className="inline-flex items-center justify-center gap-2 bg-gradient-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold shadow-glow hover:scale-105 transition">
                  Get Started <ArrowRight className="w-4 h-4" />
                </a>
                <a href={APP_URL} className="inline-flex items-center justify-center gap-2 glass px-8 py-4 rounded-xl font-semibold hover:bg-surface-elevated transition">
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-gradient-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">Business Manager</span>
          </div>
          <div className="text-center md:text-right">
            <div>© {new Date().getFullYear()} AIINFRALABS. All rights reserved.</div>
            <div className="text-xs mt-1">Founded by <span className="text-foreground font-medium">Medida Venkata Sai Vinay</span> — Founder & CEO, AIINFRALABS</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function DashboardPreview() {
  const bars = [40, 65, 50, 80, 72, 95, 60, 88, 70, 92, 78, 100];
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {/* Revenue card */}
      <div className="md:col-span-2 bg-background/60 rounded-xl p-5 border border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xs text-muted-foreground">Monthly Revenue</div>
            <div className="text-2xl font-bold">₹4,82,300</div>
          </div>
          <div className="text-xs text-green-400 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +24.6%</div>
        </div>
        <div className="flex items-end gap-1.5 h-32">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 bg-gradient-primary rounded-t opacity-80 hover:opacity-100 transition" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      {/* Top stats */}
      <div className="space-y-4">
        <div className="bg-background/60 rounded-xl p-4 border border-border">
          <div className="text-xs text-muted-foreground">Total Sales</div>
          <div className="text-xl font-bold mt-1">1,284</div>
          <div className="text-xs text-primary mt-1">This month</div>
        </div>
        <div className="bg-background/60 rounded-xl p-4 border border-border">
          <div className="text-xs text-muted-foreground">Pending Payments</div>
          <div className="text-xl font-bold mt-1">₹38,200</div>
          <div className="text-xs text-yellow-400 mt-1">12 customers</div>
        </div>
        <div className="bg-background/60 rounded-xl p-4 border border-border">
          <div className="text-xs text-muted-foreground">Top Customer</div>
          <div className="text-sm font-bold mt-1">Priya Sharma</div>
          <div className="text-xs text-muted-foreground mt-1">₹62,400 lifetime</div>
        </div>
      </div>
    </div>
  );
}
