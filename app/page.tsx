import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Jsonld } from '@/components/Jsonld';
import { VisibilityBoard } from '@/components/VisibilityBoard';
import { BRAND, DESCRIPTION, EMAIL, FAQS, SITE_URL } from '@/lib/site';

const PAGE_DATA = [
  {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${SITE_URL}/#webpage`, url: SITE_URL,
    name: 'Openink Hub: AI SEO, AEO and GEO platform', description: DESCRIPTION, inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#software` },
  },
  {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${SITE_URL}/#software`,
    name: 'Openink Hub AI-SEO', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', url: SITE_URL, description: DESCRIPTION,
    publisher: { '@id': `${SITE_URL}/#organization` },
    featureList: [
      'Keyword and customer-question research',
      'Content production and publishing',
      'Business Profile backlinks across a network of 185 sites',
      'Guest posts on 5, 10, 20, 30 or 60 blog sites',
      'Monthly SEO report in a customer panel',
    ],
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${SITE_URL}/#faq`,
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero hero2" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">AI SEO · AEO · GEO</span>
              <h1 id="hero-title" className="display">Get found on Google <em>and in AI answers,</em> on a plan you can follow every month</h1>
              <p className="lede">
                {BRAND} is an AI-powered SEO platform. It does the research, content, publishing and backlinks for your business, and shows every step in one customer panel.
              </p>
              <div className="cta-row">
                <Link className="btn btn-primary" href="/signup">Sign up</Link>
                <Link className="btn btn-ghost" href="/login">Log in</Link>
              </div>
              <p className="hero-note">New here? Sign up to start your 3-day onboarding. Already a customer? Log in to your panel.</p>
            </div>
            <div className="hero-art"><VisibilityBoard /></div>
          </div>
          <div className="wrap">
            <div className="answer">
              <h2>What is Openink Hub?</h2>
              <p>
                Openink Hub is an AI SEO, AEO (answer engine optimization) and GEO (generative engine optimization) platform. It researches your keywords and customer questions,
                produces and publishes content, builds backlinks, and reports progress month by month, so search engines and AI tools can find, understand and cite your business.
              </p>
            </div>
          </div>
        </section>

        <div className="engines" aria-label="Where your business gets found">
          <div className="wrap engines-row">
            <span>Found on</span>
            {['Google', 'Bing', 'ChatGPT', 'Gemini', 'Claude', 'Perplexity'].map((n) => <b key={n}>{n}</b>)}
          </div>
        </div>

        <section className="stats" aria-label="At a glance">
          <div className="wrap stats-row">
            <div><strong>3</strong><span>day onboarding</span></div>
            <div><strong>185</strong><span>site backlink network</span></div>
            <div><strong>5–60</strong><span>guest post sites</span></div>
            <div><strong>1000</strong><span>backlink schedule</span></div>
            <div><strong>Monthly</strong><span>report in your panel</span></div>
          </div>
        </section>

        <section className="block" id="what" aria-labelledby="what-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="what-title" className="display">What Openink Hub does for your business</h2>
              <p>One platform covers the three ways people now find businesses: classic search, direct answers, and AI assistants.</p>
            </div>
            <div className="grid g3">
              <article className="card">
                <span className="tag">SEO</span>
                <h3>Search engine optimization</h3>
                <p>Keyword research, page mapping, content and links that help your pages rank in Google and Bing.</p>
              </article>
              <article className="card">
                <span className="tag">AEO</span>
                <h3>Answer engine optimization</h3>
                <p>Questions your customers ask are researched and answered in clear, structured content, so your page can be used as the direct answer.</p>
              </article>
              <article className="card">
                <span className="tag">GEO</span>
                <h3>Generative engine optimization</h3>
                <p>Consistent business details, structured data and published profiles make your business easy for ChatGPT, Gemini, Claude and Perplexity to understand and cite.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="block tint" id="how" aria-labelledby="how-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="how-title" className="display">How it works: three days to get set up</h2>
              <p>Onboarding is short and fixed. After that, work runs on a monthly cycle and you follow it in your panel.</p>
            </div>
            <ol className="steps">
              <li>
                <h3>Onboarding and Profile Ownership</h3>
                <p>You confirm your company profile and contact details, and your registration date starts the plan.</p>
              </li>
              <li>
                <h3>Settings</h3>
                <p>Your business resolution, Google access and hosting details are set once and kept for every month.</p>
              </li>
              <li>
                <h3>Website Pages Mapping</h3>
                <p>Your key pages are matched to the keywords and questions they should answer.</p>
              </li>
            </ol>
            <h3 style={{ marginTop: 40 }}>Then, every month</h3>
            <ul className="check" style={{ maxWidth: '46em' }}>
              <li><b>Research.</b> Keywords, customer questions, People Also Ask and Quora topics for your market.</li>
              <li><b>Content.</b> Blogs written for those questions and published on your site.</li>
              <li><b>Backlinks.</b> Business profile links and guest posts published as a verified author, with the live address of each.</li>
              <li><b>Report.</b> An SEO report and your billing, in the same panel.</li>
            </ul>
          </div>
        </section>

        <section className="block" id="backlinks" aria-labelledby="bl-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="bl-title" className="display">Backlink options, one chosen for each customer</h2>
              <p>Each option is shown in your panel with the site, the date, the published link and its SEO measurements.</p>
            </div>
            <div className="grid g3">
              <article className="card">
                <span className="tag">Option 1</span>
                <h3>Business Profile Backlink</h3>
                <p>Your business profile is published across a network of 185 sites in the first month and updated later only when fresh content is needed.</p>
              </article>
              <article className="card">
                <span className="tag">Option 2</span>
                <h3>Guest Post</h3>
                <p>One article for each site on a fixed set of 5, 10, 20, 30 or 60 blog sites, scored for on-page SEO before it is published.</p>
              </article>
              <article className="card">
                <span className="tag">Option 3</span>
                <h3>1000 Backlinks</h3>
                <p>A larger backlink schedule that runs day by day through the month.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="block tint" aria-labelledby="see-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="see-title" className="display">What you see in your customer panel</h2>
            </div>
            <div className="grid g2">
              <ul className="check">
                <li><b>Your account and profile</b> with the registration date that starts your plan.</li>
                <li><b>The current month</b> and the work finished for each step.</li>
                <li><b>Published links and posts</b> with their live addresses.</li>
              </ul>
              <ul className="check">
                <li><b>SEO measurements</b> for every guest post, including score, length and readability.</li>
                <li><b>Your SEO report</b> for the month.</li>
                <li><b>Billing</b> and invoices.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="block" id="faq" aria-labelledby="faq-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="faq-title" className="display">Frequently asked questions</h2>
            </div>
            <div className="faq">
              {FAQS.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final" aria-labelledby="final-title">
          <div className="wrap">
            <h2 id="final-title" className="display">Start with a 3-day onboarding</h2>
            <p>Sign up to set up your profile, or log in to see this month&apos;s progress. Questions? Write to {EMAIL}.</p>
            <div className="cta-row">
              <Link className="btn btn-primary" href="/signup">Sign up</Link>
              <Link className="btn btn-ghost" href="/login">Log in</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Jsonld data={PAGE_DATA} />
    </>
  );
}
