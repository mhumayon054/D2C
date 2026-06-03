import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Crosshair,
  LineChart,
  LockKeyhole,
  Megaphone,
  MousePointerClick,
  PenTool,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
  Zap
} from 'lucide-react';
import React from 'react';

const assets = {
  logo: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69d9561d23917331fbd4076f.png',
  phoneOne: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69de7b6dd8d5f6ae8376478f.png',
  phoneTwo: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69de7b7dacf21ea88add6ccc.png',
  phoneThree: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69de7b843677cf2ce2633403.png',
  resultOne: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69e5c4fb38381eafa8bc3b96.png',
  resultTwo: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69e5c5248696a78b8d4c0ab1.webp',
  resultThree: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69e5c53b50b9a3263a407912.webp',
  resultFour: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69e5c5588696a78b8d4c15d8.webp',
  resultFive: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69de80c7acf21ea88adee60a.jpeg',
  guarantee: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69d9491f61984c734e033573.png'
};

const phoneMockups = [
  assets.phoneOne,
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69de7b2f3677cf2ce2631c03.png',
  assets.phoneTwo,
  assets.phoneThree,
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69de7b903d447256448722ca.png',
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/69de7b8980b446d0fb6fa5cc.png'
];

const auditAreas = [
  {
    icon: BarChart3,
    title: 'Account Structure',
    text: 'Identifying structural bottlenecks killing your scale.'
  },
  {
    icon: Megaphone,
    title: 'Creatives & Funnels',
    text: 'Diagnosing creative fatigue and funnel drop-off points.'
  },
  {
    icon: Crosshair,
    title: 'Pixel & Event Setup',
    text: 'Uncovering tracking gaps and attribution errors.'
  },
  {
    icon: PenTool,
    title: 'Copy & Offer Alignment',
    text: 'Analyzing message-offer disconnect costing you conversions.'
  },
  {
    icon: LineChart,
    title: 'Scaling Systems',
    text: 'Revealing why your scaling attempts tank performance.'
  }
];

const featureCards = [
  {
    title: 'Manual, Expert Analysis',
    text: "Not automated software or junior-level reviewers. Your audit is personally conducted by senior strategists who've managed millions in ad spend."
  },
  {
    title: 'Priority-Ranked Diagnosis',
    text: "We don't give vague recommendations. You get exact calculations showing how much money each flaw is costing you monthly."
  },
  {
    title: 'Systematic Framework',
    text: 'Our 25-point checklist covers five critical categories that determine whether your account scales profitably or burns money.'
  },
  {
    title: 'Industry-Agnostic Expertise',
    text: "Whether you're e-commerce, SaaS, coaching, real estate, or any other industry, our framework identifies the same systematic flaws."
  }
];

const transformations = [
  ['2-3x', 'ROAS Improvement', 'Within 30-60 Days'],
  ['PKR 2Lac+', 'Monthly Waste Eliminated', 'On Average Per Audit'],
  ['50-193%', 'Performance Improvement', 'Across All Key Metrics'],
  ['100%', 'Success Rate', 'Every Audit Find Profit Leads']
];

const proofStats = [
  ['100+', 'Brands Helped Globally'],
  ['$1M+', 'Meta Ads with Scalable ROAS'],
  ['5 Years', 'Performance Marketing']
];

const guaranteeStats = [
  ['200+', 'Audits Completed'],
  ['50%+', 'Avg Performance Improvement'],
  ['0', 'Failed Audits'],
  ['4', 'Continents Served']
];

const process = [
  {
    title: 'Deep Dive Analysis',
    text: 'Our senior strategists manually examine all 25 critical points in your account. No automated tools, no shortcuts—just expert human analysis of your specific setup.'
  },
  {
    title: 'Profit Leak Quantification',
    text: "We calculate exactly how much each flaw is costing you monthly. You'll see precise numbers, not vague estimates."
  },
  {
    title: 'Priority Impact Matrix',
    text: 'See which issues cost you the most and how complex each fix is. Some take 5 minutes, others need 40 hours. We map it out, then discuss if partnership makes sense.'
  },
  {
    title: 'Audit Call Recording',
    text: 'Complete audit session recording to revisit findings and analysis anytime.'
  }
];

function CtaButton({ children = 'Book Your Ad Account Audit', className = '' }) {
  return (
    <a href="#audit-form" className={`cta-button ${className}`}>
      <span>{children}</span>
      <ArrowRight size={18} />
    </a>
  );
}

function SectionEyebrow({ children }) {
  return (
    <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-talha-border bg-white px-4 py-2 text-sm font-bold text-talha-blue shadow-sm">
      <Sparkles size={15} />
      {children}
    </div>
  );
}

function TopBar() {
  return (
    <div className="top-strip">
      <div className="container-page flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-4">
        <span className="font-bold">Limited Spots This Month: Get a Audit Video + Action Plan.</span>
        <a href="#audit-form" className="inline-flex items-center gap-1 font-extrabold text-white underline underline-offset-4">
          Claim Now <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-talha-border/80 bg-white/90 backdrop-blur-xl">
      <div className="container-page flex h-[78px] items-center justify-between gap-6">
        <a href="#home" className="flex items-center">
          <img src={assets.logo} alt="D2C with Talha" className="h-[44px] w-auto object-contain" />
        </a>
        <nav className="hidden items-center gap-8 text-sm font-bold text-talha-muted lg:flex">
          <a className="hover:text-talha-blue" href="#system">Audit System</a>
          <a className="hover:text-talha-blue" href="#results">Results</a>
          <a className="hover:text-talha-blue" href="#guarantee">Guarantee</a>
          <a className="hover:text-talha-blue" href="#process">Process</a>
        </nav>
        <CtaButton className="hidden min-w-fit px-5 py-3 text-sm md:inline-flex" />
      </div>
    </header>
  );
}

function HeroForm() {
  return (
    <form id="audit-form" className="hero-form" onSubmit={(event) => event.preventDefault()}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-talha-blue">Free audit application</p>
          <h3 className="mt-2 text-2xl font-black text-talha-ink">Book Your Audit Call Now</h3>
        </div>
        <div className="rounded-2xl bg-talha-blue/10 p-3 text-talha-blue">
          <ClipboardCheck size={28} />
        </div>
      </div>
      <label>
        First Name *
        <input placeholder="Enter your first name" required />
      </label>
      <label>
        Email *
        <input placeholder="Enter your email" type="email" required />
      </label>
      <label>
        Phone *
        <input placeholder="Enter your phone number" type="tel" required />
      </label>
      <button type="submit" className="cta-button mt-2 w-full justify-center border-none">
        <span>Book Your Audit Call Now</span>
        <ArrowRight size={18} />
      </button>
      <p className="mt-4 text-center text-xs font-semibold text-talha-muted">
        Only 20 slots available this month • No contracts • No obligations
      </p>
    </form>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-video-card">
        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-black text-talha-ink shadow-soft">
          <PlayCircle className="text-talha-blue" size={20} /> Audit Video
        </div>
        <img src={assets.resultFour} alt="Performance dashboard results" className="h-full w-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-talha-ink/70 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-white/95 p-5 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-talha-blue">Profit Leaks Found</p>
              <p className="mt-1 text-3xl font-black text-talha-ink">25-Point System™</p>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-talha-blue text-white shadow-blue">
              <Target size={28} />
            </div>
          </div>
        </div>
      </div>
      <img src={assets.phoneOne} alt="Ecommerce mobile store example" className="hero-phone hero-phone-one" />
      <img src={assets.phoneTwo} alt="Ecommerce mobile store example" className="hero-phone hero-phone-two" />
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-white via-talha-panel to-white pb-16 pt-14 lg:pb-24 lg:pt-20">
      <div className="blue-blur left-[8%] top-[18%]" />
      <div className="blue-blur right-[7%] top-[35%] opacity-40" />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-talha-border bg-white px-4 py-2 text-sm font-extrabold text-talha-blue shadow-sm">
            <BadgeCheck size={17} /> For E-commerce CEOs Serious About Growth
          </div>
          <h1 className="max-w-5xl font-display text-[42px] font-black leading-[1.04] tracking-[-0.055em] text-talha-ink sm:text-[58px] lg:text-[70px]">
            Fix Your Funnel and Creative System to Unlock Revenue, Scalability, and Profit in Your D2C Brand.
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] font-semibold leading-8 text-talha-muted sm:text-[21px]">
            Drive higher ROAS in 90 days through AI-aligned funnel and creative systems, built for serious D2C brands.
          </p>
          <div className="mt-7 flex flex-col gap-3 text-[16px] font-extrabold text-talha-ink sm:flex-row sm:flex-wrap">
            {['Data-Driven Funnel Audit', 'Improve ROAS, AOV and Profit', 'Backed by $1M+ Data Insights'].map((item) => (
              <span key={item} className="hero-pill"><Check size={18} /> {item}</span>
            ))}
          </div>
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <CtaButton />
            <p className="max-w-xs text-sm font-bold leading-6 text-talha-muted">Because I’m tired of burning cash on traffic that doesn't convert.</p>
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <HeroVisual />
          <HeroForm />
        </div>
      </div>
    </section>
  );
}

function PhoneMarquee() {
  return (
    <section className="overflow-hidden border-y border-talha-border bg-white py-10">
      <div className="marquee-track">
        {[...phoneMockups, ...phoneMockups].map((src, index) => (
          <div className="phone-logo-card" key={`${src}-${index}`}>
            <img src={src} alt="D2C brand mobile landing page" />
          </div>
        ))}
      </div>
    </section>
  );
}

function ProofStats() {
  return (
    <section className="bg-white py-14">
      <div className="container-page grid gap-5 md:grid-cols-3">
        {proofStats.map(([value, label]) => (
          <div key={label} className="stat-card">
            <h3>{value}</h3>
            <p>{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AuditSystem() {
  return (
    <section id="system" className="section-pad bg-talha-panel">
      <div className="container-page">
        <div className="mx-auto max-w-4xl text-center">
          <SectionEyebrow>The Talha 25-Point Audit System™</SectionEyebrow>
          <h2 className="section-title">Finally, a systematic approach to Facebook ads that actually work at scale.</h2>
          <p className="section-copy">
            Here's what you just discovered in the video: every "Facebook ads expert" is selling you tactics while your foundation crumbles underneath. Our proprietary audit system is different. Instead of chasing the latest hack, we forensically examine the 25 critical failure points that cause 99% of high-spend accounts to leak money.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {auditAreas.map(({ icon: Icon, title, text }) => (
            <div key={title} className="audit-card">
              <div className="audit-icon"><Icon size={30} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-4">
          {featureCards.map((card) => (
            <div key={card.title} className="feature-card">
              <CheckCircle2 className="text-talha-blue" size={26} />
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Results() {
  const resultImages = [assets.resultOne, assets.resultTwo, assets.resultThree, assets.resultFour, assets.resultFive];
  return (
    <section id="results" className="section-pad bg-white">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Client Results That Speak for Themselves</SectionEyebrow>
          <h2 className="section-title">We’ve helped ecommerce brands turn browsers into buyers — and traffic into serious revenue.</h2>
          <p className="section-copy">
            Here’s what clients achieved after applying better funnels, tracking, creative systems and account structure fixes.
          </p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <div className="result-card lg:col-span-2">
            <img src={resultImages[3]} alt="Sales and ecommerce performance dashboard" />
          </div>
          <div className="grid gap-5">
            <div className="result-card"><img src={resultImages[0]} alt="Meta ads result screenshot" /></div>
            <div className="result-card"><img src={resultImages[4]} alt="Conversion rate uplift chart" /></div>
          </div>
          <div className="result-card"><img src={resultImages[1]} alt="Meta ads ROAS screenshot" /></div>
          <div className="result-card"><img src={resultImages[2]} alt="Ad account performance screenshot" /></div>
          <div className="result-summary-card">
            <Trophy size={36} />
            <h3>Built for profitable scale, not random ad hacks.</h3>
            <p>Each audit connects creative, offer, funnel, tracking and account structure into one practical action plan.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Transformation() {
  return (
    <section className="section-pad bg-talha-ink text-white">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white">
            <Zap size={16} /> the transformation you can expect:
          </div>
          <h2 className="section-title text-white">Numbers that make your ad account easier to scale.</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {transformations.map(([value, title, sub]) => (
            <div key={title} className="dark-stat-card">
              <h3>{value}</h3>
              <p>{title}</p>
              <span>{sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <section id="guarantee" className="section-pad overflow-hidden bg-talha-panel">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto flex max-w-md justify-center lg:mx-0">
          <div className="absolute inset-8 rounded-full bg-talha-blue/20 blur-3xl" />
          <img src={assets.guarantee} alt="100% money back guarantee" className="relative w-[265px] object-contain drop-shadow-2xl" />
        </div>
        <div>
          <SectionEyebrow>My 100% Money-Back Guarantee</SectionEyebrow>
          <h2 className="section-title">Here's my ironclad promise to you:</h2>
          <div className="mt-6 space-y-4 text-lg font-semibold leading-8 text-talha-muted">
            <p>If our audit doesn't uncover at least 3 critical profit leaks you didn't know existed...</p>
            <p>If we don't quantify the exact monthly cost of your biggest tracking and attribution gaps...</p>
            <p>If you don't walk away thinking "I need to fix this NOW" after seeing what's actually broken...</p>
          </div>
          <div className="mt-7 rounded-[28px] bg-white p-6 shadow-soft">
            <h3 className="text-2xl font-black text-talha-ink">I'll refund every single penny. No questions asked.</h3>
            <p className="mt-3 text-base font-semibold leading-7 text-talha-muted">
              Because in over 200+ audits across every industry and spending level, we've never failed to identify significant profit leaks. The systematic flaws are so predictable that finding them is almost guaranteed.
            </p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-4">
            {guaranteeStats.map(([value, label]) => (
              <div key={label} className="mini-stat">
                <h4>{value}</h4>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="section-pad bg-white">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Your Audit Process</SectionEyebrow>
          <h2 className="section-title">Simple & Systematic</h2>
        </div>
        <div className="relative mt-14 grid gap-6 lg:grid-cols-4">
          {process.map((item, index) => (
            <div key={item.title} className="process-card">
              <div className="process-number">0{index + 1}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-4 pb-10 pt-2 md:px-6">
      <div className="mx-auto max-w-[1180px] overflow-hidden rounded-[36px] bg-talha-blue p-8 text-center text-white shadow-blue md:p-14">
        <div className="mx-auto max-w-4xl">
          <LockKeyhole className="mx-auto mb-5" size={42} />
          <h2 className="font-display text-[34px] font-black leading-tight tracking-[-0.04em] md:text-[54px]">
            The question isn’t whether you need this audit. If you're spending $300+ daily on Facebook ads, you absolutely do.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg font-semibold leading-8 text-white/90">
            The question is: will you be one of the 20 businesses this month who finally fixes what’s broken?
          </p>
          <a href="#audit-form" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-black uppercase tracking-wide text-talha-blue transition hover:-translate-y-1 hover:shadow-2xl">
            BOOK YOUR AUDIT NOW – RISK FREE <ArrowRight size={19} />
          </a>
          <p className="mt-6 text-sm font-bold text-white/90">Only 20 slots available this month • No contracts • No obligations • 100% money-back guarantee</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white py-10">
      <div className="container-page flex flex-col items-center justify-between gap-6 border-t border-talha-border pt-8 text-center md:flex-row md:text-left">
        <img src={assets.logo} alt="D2C with Talha" className="h-10 w-auto object-contain" />
        <p className="text-sm font-semibold text-talha-muted">© {new Date().getFullYear()} D2C with Talha. Funnel audit landing page.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-white font-sans text-talha-ink antialiased">
      <TopBar />
      <Header />
      <Hero />
      <PhoneMarquee />
      <ProofStats />
      <AuditSystem />
      <Results />
      <Transformation />
      <Guarantee />
      <Process />
      <FinalCta />
      <Footer />
    </main>
  );
}
