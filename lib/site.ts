export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://portal.openinkhub.cloud').replace(/\/+$/, '');
export const BRAND = 'Openink Hub';
export const EMAIL = 'info@openinkhub.io';
export const PHONE_DISPLAY = '+91 7004411727';
export const PHONE_TEL = '+917004411727';
export const PARENT_SITE = 'https://openinkhub.io';

export const TITLE = 'Openink Hub | AI SEO, AEO and GEO platform with a monthly customer panel';
export const DESCRIPTION =
  'Openink Hub researches your keywords and customer questions, publishes content, builds backlinks and reports every month, so your business gets found on Google and in AI answers.';

export interface Faq { q: string; a: string }

// Shown on the page AND emitted as FAQPage JSON-LD, so the two can never drift apart.
export const FAQS: Faq[] = [
  {
    q: 'What is Openink Hub?',
    a: 'Openink Hub is an AI-powered SEO platform for businesses. It researches your keywords and customer questions, produces and publishes content, builds backlinks, and shows the progress of every month in a customer panel you sign in to.',
  },
  {
    q: 'What is the difference between SEO, AEO and GEO?',
    a: 'SEO (search engine optimization) helps your pages rank in Google and Bing. AEO (answer engine optimization) shapes your content so it is used as the direct answer to a question. GEO (generative engine optimization) makes your business easy for AI tools such as ChatGPT, Gemini, Claude and Perplexity to find, understand and cite.',
  },
  {
    q: 'How does onboarding work?',
    a: 'Onboarding takes three days. Day 1 is Onboarding and Profile Ownership, where you confirm your company profile and contact details. Day 2 is Settings, covering your business resolution, Google access and hosting. Day 3 is Website Pages Mapping, where your key pages are matched to your target keywords.',
  },
  {
    q: 'What do I see in the customer panel?',
    a: 'You see your account and profile, the month you are in, the work finished for each step, your SEO report, the links and posts published for you with their live addresses, and your billing. Each step is shown only when it is complete.',
  },
  {
    q: 'Which backlink options are available?',
    a: 'There are three options and a customer can choose more than one service. Business Profile Backlink publishes your business profile across a network of 185 sites. Guest Post publishes articles on a fixed set of 5, 10, 20, 30 or 50 blog sites. The Backlinks plans (250, 500, 750 or 1000) run a month-by-month backlink schedule.',
  },
  {
    q: 'How long does SEO take to show results?',
    a: 'SEO is gradual. How fast you move depends on your starting point, your competition and your market. Openink Hub reports every month so you can see what was done and what changed, and we do not promise a fixed ranking or a fixed date.',
  },
  {
    q: 'Do I need technical knowledge to use it?',
    a: 'No. The platform asks for business details and access once, then does the research, writing and publishing steps for you. You only review what is shown in your panel.',
  },
  {
    q: 'How do I sign up or log in?',
    a: 'Use the Sign up button at the top of this page to start onboarding, or the Log in button if you already have an account. For help, write to ' + EMAIL + ' or call ' + PHONE_DISPLAY + '.',
  },
];
