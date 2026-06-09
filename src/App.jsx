import React from 'react';
import { Mail, ChevronDown, Video } from 'lucide-react';

const cdn = 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https%3A//assets.cdn.filesafe.space/45WplR21952Q23bbxznb/media/';

const images = {
  logo: `${cdn}69d9561d23917331fbd4076f.png`,
  phones: [
    `${cdn}69de7b2f3677cf2ce2631c03.png`,
    `${cdn}69de7b7dacf21ea88add6ccc.png`,
    `${cdn}69de7b843677cf2ce2633403.png`,
    `${cdn}69de7b903d447256448722ca.png`,
    `${cdn}69de7b8980b446d0fb6fa5cc.png`,
    `${cdn}69de7b6dd8d5f6ae8376478f.png`,
    `${cdn}69de7b76d8d5f6ae837649ec.png`,
    `${cdn}69de7b2f3677cf2ce2631c03.png`,
    `${cdn}69de7b7dacf21ea88add6ccc.png`
  ],
  auditIcons: [
    `${cdn}69d939b4982fd67a352b9678.png`,
    `${cdn}69d939bc982fd67a352b9837.png`,
    `${cdn}69d939c4049c883cac16e8df.png`,
    `${cdn}69d939c9a4e6aa34cb93f709.png`,
    `${cdn}69d939d19a68c417bdfaeea5.png`
  ],
  results: {
    first: `${cdn}69e5c4fb38381eafa8bc3b96.png`,
    second: `${cdn}69e5c5248696a78b8d4c0ab1.webp`,
    third: `${cdn}69e5c53b50b9a3263a407912.webp`,
    collage: `${cdn}69e5c5588696a78b8d4c15d8.webp`,
    chart: `${cdn}69de80c7acf21ea88adee60a.jpeg`,
    slack: `${cdn}69de80c6acf21ea88adee5ba.jpeg`,
    testOne: `${cdn}69de80c63677cf2ce264ac5b.jpeg`,
    testTwo: `${cdn}69de80c6b935a2d764be7ff3.jpeg`
  },
  guarantee: `${cdn}69d9491f61984c734e033573.png`
};

const auditCards = [
  {
    title: 'Account Structure',
    text: 'Identifying structural bottlenecks killing your scale'
  },
  {
    title: 'Creatives & Funnels',
    text: 'Daignosing creative fatigue and funnel drop-off points'
  },
  {
    title: 'Pixel & Event Setup',
    text: 'Uncovering tracking gaps and attribution errors'
  },
  {
    title: 'Copy & Offer Alignment',
    text: 'Analyzing message-offer disconnect costing you conversions'
  },
  {
    title: 'Scaling Systems',
    text: 'Revealing why your scaling attempts tank performance'
  }
];

const frameworkCards = [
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

const transformationStats = [
  ['2-3x', 'ROAS Improvement', 'Within 30-60 Days'],
  ['PKR 2Lac+', 'Monthly Waste Eliminated', 'On Average Per Audit'],
  ['50-193%', 'Performance Improvement', 'Across All Key Metrics'],
  ['100%', 'Success Rate', 'Every Audit Find Profit Leads']
];

const proofStats = [
  ['200+', 'Audits Completed'],
  ['50%+', 'Avg Performance Improvement'],
  ['0', 'Failed Audits'],
  ['4', 'Continents Served']
];

const processCards = [
  {
    title: 'Deep Dive Analysis',
    text: 'Our senior strategists manually examine all 25 critical points in your account. No automated tools, no shortcuts—just expert human analysis of your specific setup.'
  },
  {
    title: 'Profit Leak Quantification',
    text: "We calculate exactly how much each flaw is costing you monthly. You'll see precise numbers, not vague estimates.",
    blue: true
  },
  {
    title: 'Priority Impact Matrix',
    text: 'See which issues cost you the most and how complex each fix is. Some take 5 minutes, others need 40 hours. We map it out, then discuss if partnership makes sense.'
  },
  {
    title: 'Audit Call Recording',
    text: 'Complete audit session recording to revisit findings and analysis anytime.',
    blue: true
  }
];

function TopBar() {
  return (
    <a href="#audit-form" className="topbar">
      <span>🔥 Limited Spots This Month: Get a Audit Video + Action Plan.</span>
      <strong>→ Claim Now</strong>
    </a>
  );
}

function HeroForm() {
  return (
    <div id="audit-form" className="form-card">
      <label htmlFor="firstName">First Name *</label>
      <input id="firstName" type="text" placeholder="First Name" />

      <label htmlFor="email">Email *</label>
      <div className="input-icon-wrap">
        <Mail size={17} strokeWidth={1.9} />
        <input id="email" type="email" placeholder="Email" />
      </div>

      <label htmlFor="phone">Phone *</label>
      <div className="phone-input-wrap">
        <span className="flag">🇵🇰</span>
        <ChevronDown size={14} strokeWidth={1.9} />
        <input id="phone" type="tel" placeholder="Phone" />
      </div>

      <button type="button">Book Your Audit Call Now</button>
    </div>
  );
}

function Hero() {
  return (
    <header className="hero">
      <div className="logo-wrap">
        <img src={images.logo} alt="D2C with Talha" />
      </div>

      <div className="hero-inner">
        <div className="eyebrow">For E-commerce CEOs Serious About Growth</div>
        <h1>Fix Your Funnel and Creative System to Unlock Revenue, Scalability, and Profit in Your D2C Brand.</h1>
        <p className="hero-subtitle">Drive higher ROAS in 90 days through AI-aligned funnel and creative systems, built for serious D2C brands</p>

        <div className="benefit-line">
          <span>☑️Data-Driven Funnel Audit</span>
          <span>☑️ Improve ROAS, AOV and Profit</span>
          <span>☑️Backed by $1M+ Data Insights</span>
        </div>

        <a href="#audit-form" className="hero-button">Book Your Ad Account Audit</a>
        <p className="microcopy">Because I’m tired of burning cash on traffic that doesn't convert.</p>

        <div className="video-frame" aria-label="Audit video placeholder">
          <Video size={29} fill="white" stroke="white" />
        </div>
      </div>
    </header>
  );
}

function PhoneStrip() {
  const loopPhones = [...images.phones, ...images.phones];

  return (
    <section className="phone-strip-section">
      <div className="phone-marquee" aria-label="Ecommerce landing page examples">
        <div className="phone-track">
          {loopPhones.map((src, index) => (
            <img
              key={`${src}-${index}`}
              src={src}
              alt={index < images.phones.length ? 'Ecommerce mobile landing page example' : ''}
              aria-hidden={index >= images.phones.length ? 'true' : undefined}
              className="phone-shot"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AuditSystem() {
  return (
    <section className="audit-system">
      <div className="stat-row stat-row-top">
        <div>
          <strong>100+</strong>
          <span>Brands Helped Globally</span>
        </div>
        <div>
          <strong>$1M+</strong>
          <span>Meta Ads with Scalable ROAS</span>
        </div>
        <div>
          <strong>5 Years</strong>
          <span>Performance Marketing</span>
        </div>
      </div>

      <div className="system-copy">
        <h2>The Talha <span>25-Point Audit System™</span></h2>
        <h3>Finally, a systematic approach to Facebook ads that actually work at scale.</h3>
        <p>Here's what you just discovered in the video: every "Facebook ads expert" is selling you tactics while your foundation crumbles underneath. Our proprietary audit system is different. Instead of chasing the latest hack, we forensically examine the 25 critical failure points that cause 99% of high-spend accounts to leak money.</p>
      </div>

      <div className="audit-card-grid">
        {auditCards.map((card, index) => (
          <article className="audit-card" key={card.title}>
            <img src={images.auditIcons[index]} alt="" aria-hidden="true" />
            <h4>{card.title}</h4>
            <p>{card.text}</p>
          </article>
        ))}
      </div>

      <div className="framework-grid">
        {frameworkCards.map((card) => (
          <article className="framework-card" key={card.title}>
            <h4>✓ {card.title}</h4>
            <p>{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Results() {
  return (
    <section className="results-section">
      <div className="results-inner">
        <h2>Client Results That<br />Speak for Themselves</h2>
        <p>We’ve helped ecommerce brands just like yours turn browsers into buyers — and traffic into serious revenue.<br />Here’s what our clients achieved after working with us:</p>

        <div className="results-grid">
          <img className="result-img result-wide" src={images.results.first} alt="Client ROAS before and after result" />
          <img className="result-img result-wide" src={images.results.second} alt="Client account performance before and after result" />
          <img className="result-img result-wide" src={images.results.third} alt="Client ROAS before and after comparison" />
          <img className="result-img result-collage" src={images.results.collage} alt="Client sales and ads performance collage" />
          <img className="result-img result-small" src={images.results.chart} alt="Conversion rate and revenue per site visitor lift" />
          <img className="result-img result-small" src={images.results.slack} alt="Client testimonial and split test result" />
        </div>
      </div>
    </section>
  );
}

function Transformation() {
  return (
    <section className="transformation">
      <h2>The Transformation You Can Expect:</h2>
      <div className="transformation-grid">
        {transformationStats.map(([number, title, caption]) => (
          <div key={title}>
            <strong>{number}</strong>
            <span>{title}</span>
            <small>{caption}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <section className="guarantee-section">
      <img src={images.guarantee} alt="100% money back guarantee badge" className="guarantee-badge" />
      <h2>My 100% Money-Back Guarantee</h2>
      <h3>Here's my ironclad promise to you:</h3>
      <p className="guarantee-lines">If our audit doesn't uncover at least 3 critical profit leaks you didn't know existed...<br />If we don't quantify the exact monthly cost of your biggest tracking and attribution gaps...<br />If you don't walk away thinking "I need to fix this NOW" after seeing what's actually broken...</p>
      <p className="refund-line">I'll refund every single penny. No questions asked.</p>
      <h3>Why I Can Make This Guarantee:</h3>
      <p className="guarantee-copy">Because in over 200+ audits across every industry and spending level, we've never failed to identify significant profit leaks. The systematic flaws are so predictable, so consistent, that finding them is almost guaranteed.</p>
    </section>
  );
}

function Process() {
  return (
    <section className="process-section">
      <div className="proof-stat-row">
        {proofStats.map(([number, text]) => (
          <div key={text}>
            <strong>{number}</strong>
            <span>{text}</span>
          </div>
        ))}
      </div>

      <h2>Your Audit Process (Simple & Systematic)</h2>
      <div className="process-grid">
        {processCards.map((card, index) => (
          <article className={card.blue ? 'process-card blue' : 'process-card'} key={card.title}>
            <h3 style={index === 0 || index === 2 ? {color: "black"} : {}}>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </div>

      <div className="final-cta-box">
        <p>The question isn’t whether you need this audit. If you're spending $300+ daily on<br />Facebook ads, you absolutely do.</p>
        <h3>The question is: will you be one of the 20 businesses<br />This month who finally fixes what’s broken?</h3>
        <a href="#audit-form" className="final-mobile-button">BOOK YOUR AUDIT NOW – RISK FREE</a>
        <small>Only 20 slots available this month • No contracts • No obligations • 100% money-back guarantee</small>
      </div>
    </section>
  );
}

function App() {
  return (
    <main>
      <TopBar />
      <Hero />
      <section className="form-band">
        <HeroForm />
      </section>
      <PhoneStrip />
      <AuditSystem />
      <Results />
      <Transformation />
      <Guarantee />
      <Process />
    </main>
  );
}

export default App;
