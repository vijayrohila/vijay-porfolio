const EMAIL = 'vijayrohila9@gmail.com';
const PHONE = '+91 97200 08583';
const LINKEDIN = 'https://www.linkedin.com/in/vijay-rohila-0002ab101/';
const RESUME = '/Vijay_Kumar_Resume.pdf';

const stats = [
  ['10+', 'years building for the web'],
  ['30+', 'client products shipped'],
  ['7', 'payment gateways integrated'],
  ['3', 'platforms: web, iOS and Android'],
];

const A = () => <span className="arr" aria-hidden="true">→</span>;
const D = () => <div className="down" aria-hidden="true">↓</div>;
const N = ({ children, k }) => <span className={'node' + (k ? ' ' + k : '')}>{children}</span>;

const cases = [
  {
    hue: 'var(--c1)', kind: 'Safety · AI', title: 'Cray',
    sum: 'A dating-safety platform: a consumer web app, admin and campus dashboards, and the microservices behind them.',
    pts: [
      'Consumer web app in Next.js 16 and TypeScript for background checks, catfish checks, photo and conversation scans, and BaeScore, CrayScore and SchemerScore reports.',
      'Backend-for-frontend that proxies to AWS Lambda services, with Cognito tokens kept in httpOnly cookies, Stripe subscriptions, S3 uploads and OpenTelemetry tracing.',
      'Admin dashboard for schools, assessments, users and campus partners with token-based billing, calling seven NestJS microservices directly.',
      'Production hardening of those services: security fixes, 3,600+ unit tests, 530 integration checks, failure-injection tests and Prometheus alerts.',
    ],
    stack: ['Next.js 16', 'TypeScript', 'NestJS', 'MongoDB', 'AWS Lambda', 'Cognito', 'ECS', 'Stripe', 'Vitest', 'Playwright'],
    panel: (
      <>
        <div className="cap"><b>Two front ends, one platform</b></div>
        <div className="lane"><small>CONSUMER</small><div className="row"><N>web app</N><A /><N k="hi">Next.js BFF</N><A /><N>Lambda services</N></div></div>
        <div className="lane"><small>ADMIN</small><div className="row"><N>admin dashboard</N><A /><N k="hi">7 NestJS services</N><A /><N k="ok">DocumentDB</N></div></div>
        <div className="fig">
          <div><b>7</b><span>microservices</span></div>
          <div><b>3,600+</b><span>unit tests</span></div>
          <div><b>530</b><span>integration checks</span></div>
        </div>
      </>
    ),
  },
  {
    hue: 'var(--c2)', kind: 'Health · AI', title: 'Couples Therapy',
    sum: 'Both partners take an assessment, and the platform turns their answers into an AI-written "Relationship MRI" report.',
    pts: [
      'User web app in Next.js, TypeScript and Tailwind with sign-up, OTP verification, Google and Apple sign-in, and a partner-invite flow.',
      'Serverless API on AWS Lambda and API Gateway with DocumentDB, deployed with the Serverless Framework.',
      'Stripe payment for assessments, and email through Amazon SES and SQS for invites and OTPs.',
      'Separate admin front end and back end for managing users, programs and reports.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Serverless', 'AWS Lambda', 'DocumentDB', 'SES · SQS', 'Stripe'],
    panel: (
      <>
        <div className="cap"><b>From two sets of answers to one report</b></div>
        <div className="row"><N>partner A</N><N>partner B</N><A /><N k="hi">scoring</N><A /><N>AI report</N></div>
        <div className="zones" style={{ marginTop: 6 }}>
          <div className="zone"><i style={{ background: '#22b07d' }} />Green zones: relationship strengths</div>
          <div className="zone"><i style={{ background: '#f2a33a' }} />Caution zones: weakening foundations</div>
          <div className="zone"><i style={{ background: '#ff5a5a' }} />Red zones: areas to work on first</div>
        </div>
      </>
    ),
  },
  {
    hue: 'var(--c3)', kind: 'Fitness', title: 'Elite',
    sum: 'A fitness app platform: the admin dashboard and API behind workout programs, nutrition, coaching and community.',
    pts: [
      'Programs built from weeks, days, workouts and a movement library, plus instant workouts, fitness goals and equipment.',
      'Nutrition and recipes, trainer profiles, challenges, community posts, groups and real-time chat over Socket.io.',
      'In-app store with coupons and web subscriptions through Stripe; video processing with ffmpeg and image handling for HEIC uploads.',
    ],
    stack: ['Node.js', 'Express', 'MySQL', 'Socket.io', 'AWS S3', 'Cognito', 'Firebase', 'Stripe', 'ffmpeg'],
    panel: (
      <>
        <div className="cap"><b>How a training program is built</b></div>
        <div className="row"><N k="hi">program</N><A /><N>weeks</N><A /><N>days</N><A /><N>workouts</N><A /><N k="ok">movements</N></div>
        <div className="row" style={{ marginTop: 8 }}><N>nutrition</N><N>recipes</N><N>trainers</N><N>challenges</N><N>chat</N><N>store</N></div>
      </>
    ),
  },
  {
    hue: 'var(--c4)', kind: 'Pets', title: 'AllTails Care',
    sum: 'A pet wellness app for tracking feeding, medication, vaccinations and vet visits, shared with family, sitters and vets.',
    pts: [
      'Three Node.js services: the user web app, the admin dashboard and the mobile API for the iOS and Android apps.',
      'In-app subscriptions verified with the App Store Server API, plus Stripe on the web.',
      'Scheduled jobs for reminders, Firebase push notifications, Redis caching, rate limiting and CSRF protection.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Redis', 'Firebase', 'App Store API', 'Stripe', 'AWS S3'],
    url: 'https://alltailscare.com/',
    panel: (
      <>
        <div className="cap"><b>One backend, three apps</b></div>
        <div className="row"><N>iOS</N><N>Android</N><N>web</N><N>admin</N></div>
        <D />
        <div className="row"><N k="hi">mobile API</N><N k="hi">user web</N><N k="hi">dashboard</N></div>
        <D />
        <div className="row"><N k="ok">MongoDB</N><N>Redis</N><N>reminder jobs</N><N>push</N></div>
      </>
    ),
  },
  {
    hue: 'var(--c5)', kind: 'B2B marketplace', title: 'Supplier platform',
    sum: 'A B2B platform connecting business owners, event producers and procuring entities, with jobs and opportunities matched by AI.',
    pts: [
      'Admin panel in React and Vite covering business owners, event producers, procuring entities, jobs, opportunities, matches and transactions.',
      'Separate React apps for business owners and event producers, with maps, scheduling and analytics.',
      'Zoom meetings, OCR on uploaded documents, speech-to-text, PDF and Excel exports, and real-time updates over Socket.io.',
    ],
    stack: ['React', 'Vite', 'MUI', 'Redux Toolkit', 'Socket.io', 'Google Maps', 'Zoom SDK', 'Tesseract.js'],
    panel: (
      <>
        <div className="cap"><b>Three apps around one marketplace</b></div>
        <div className="row"><N>business owners</N><N>event producers</N><N>procuring entities</N></div>
        <D />
        <div className="row"><N k="hi">opportunities</N><A /><N k="hi">AI matches</N><A /><N k="ok">deals</N></div>
        <div className="row" style={{ marginTop: 8 }}><N>admin panel</N><N>jobs</N><N>reports</N><N>meetings</N></div>
      </>
    ),
  },
];

const more = [
  { hue: 'var(--c6)', kind: 'Food · Health', t: 'Gourmet Miles', d: 'Finds nearby restaurants and recipes that suit your allergies and medical conditions, with rewards and subscriptions.', s: ['Node.js', 'MySQL', 'DynamoDB', 'Redis'] },
  { hue: 'var(--c2)', kind: 'E-commerce', t: 'Kooli Mooli', d: 'Gifting store: import contacts and groups, pick gifts for them and check out, with vendor and admin panels.', s: ['Express', 'MySQL', 'Stripe', 'UPS'] },
  { hue: 'var(--c4)', kind: 'Food', t: "Where's the Food Truck", d: 'Helps people find food trucks nearby, browse menus and order.', s: ['Web', 'Location'], u: 'https://wheresthefoodtruck.com/' },
  { hue: 'var(--c1)', kind: 'Wellbeing', t: 'Connected Path', d: 'Web app and dashboard, plus the companion Aligned app on Android.', s: ['Web', 'Dashboard', 'Android'], u: 'https://web.connected-path.com/' },
  { hue: 'var(--c3)', kind: 'Accounts', t: 'Lullabee API', d: 'Account and sign-in API: sign-up, JWT with refresh tokens, password reset and account deletion.', s: ['Node.js', 'MongoDB', 'Redis', 'JWT'] },
  { hue: 'var(--c5)', kind: 'Compliance', t: 'Fitfluncer', d: 'Web flow that lets users delete their account, as the App Store and Google Play require.', s: ['Express', 'JWT'] },
];

const alsoAt = [
  ['HungryVX', 'https://www.hungryvx.com/'], ['eAmpact', 'https://www.eampact.com/'], ['Gainswave', 'https://gainswave.com/'],
  ['Maspermind', 'https://maspermind.com/'], ['Triton CIL', 'https://www.tritoncil.net/'],
];

const rules = [
  ['Readable over clever', 'Code the next developer can pick up without a walkthrough. Clear names, small functions, no magic.'],
  ['Trust the webhook, not the redirect', 'A payment is done when the gateway confirms it on the server, not when the browser reaches a thank-you page.'],
  ['Tokens stay out of the browser', 'Sign-in with OAuth, Cognito or JWT, with tokens in httpOnly cookies, short lifetimes and narrow permissions.'],
  ['Tested before it ships', 'Unit, integration and end-to-end tests where they matter, and the slow query found before it is fixed.'],
];

const jobs = [
  { co: 'Wegile', role: 'Web Developer', when: 'Oct 2020 – Present', now: true, pts: [
    'Full-stack work on products including Cray, Couples Therapy, Elite, AllTails Care, the Supplier platform, Gourmet Miles and Kooli Mooli.',
    'Next.js and React front ends, Node.js, Express and NestJS back ends, and serverless APIs on AWS Lambda.',
    'Payment gateways, in-app subscriptions, OAuth/Cognito sign-in and third-party APIs; MongoDB, MySQL, PostgreSQL and Pinecone.',
  ] },
  { co: 'Esferasoft Pvt. Ltd.', role: 'Web Developer', when: 'Nov 2018 – Oct 2020', pts: [
    'Built Laravel and MySQL web apps, app backends and admin panels for travel, hospitality, deals and delivery clients.',
    'Projects included Dealslooter, eCensus, Travel Tour, Ibring, Towing App, Jel a Team and Student App.',
  ] },
  { co: 'Rudra Intersoft', role: 'Web Developer', when: 'Nov 2017 – Nov 2018', pts: [
    'Built a school management system, a school CRM and a Drive Uploader tool in Laravel and MySQL.',
  ] },
  { co: 'Immanent Solutions, Mohali', role: 'Web & App Developer', when: 'Jan 2016 – Nov 2017', pts: [
    'Built CodeIgniter websites for overseas clients, including an athlete portal for CrossFit South Delta (Canada), I Got a Dollar and Community Capper.',
  ] },
];

const skills = [
  { h: 'Strongest in', top: true, items: ['Node.js', 'Express.js', 'Next.js', 'React', 'TypeScript', 'MongoDB', 'MySQL'] },
  { h: 'Backend and cloud', items: ['NestJS', 'AWS Lambda', 'Serverless', 'Cognito', 'S3', 'SES · SQS', 'Redis', 'Socket.io', 'PostgreSQL', 'Pinecone'] },
  { h: 'Payments and APIs', items: ['Stripe', 'PayPal', 'Razorpay', 'Square', 'GoCardless', 'App Store API', 'Google Maps', 'UPS', 'Zoom SDK'] },
  { h: 'Also', items: ['PHP', 'Laravel', 'CodeIgniter', 'Vitest', 'Playwright', 'Firebase', 'Git', 'Linux'] },
];

import Motion from './Motion';

const pad = n => String(n).padStart(2, '0');
const host = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Home() {
  return (
    <>
      <nav className="nav band">
        <div className="wrap">
          <a className="brand" href="#top"><i>VK</i>Vijay Kumar</a>
          <ul>
            <li><a href="#work">Work</a></li>
            <li className="hide"><a href="#how">How I work</a></li>
            <li className="hide2"><a href="#experience">Experience</a></li>
            <li className="hide"><a href="#contact">Contact</a></li>
            <li><a className="pill" href={RESUME} download>Resume</a></li>
          </ul>
        </div>
      </nav>

      <header className="band" id="top">
        <div className="wrap">
          <div className="hero intro-anim">
            <div>
              <div className="status"><i aria-hidden="true" />Open to full-stack developer roles</div>
              <h1>I build the web apps, APIs and payment systems behind real products.</h1>
              <p className="intro">Full-stack developer with 10+ years in Node.js, Next.js, React and NestJS. At Wegile I've built for dating safety, couples therapy, fitness, pet care and B2B marketplaces: consumer apps, admin dashboards, serverless and microservice backends.</p>
              <div className="btns">
                <a className="btn solid" href="#work">See case studies</a>
                <a className="btn" href={RESUME} download>Download resume</a>
              </div>
            </div>
            <div className="me">
              <div className="frame">
                <img src="/photo.jpg" alt="Vijay Kumar" width="560" height="560" />
                <div className="badge">
                  <div><b>Vijay Kumar</b><span>Saharanpur, India</span></div>
                  <span className="now">at Wegile</span>
                </div>
              </div>
            </div>
          </div>
          <div className="stats">
            {stats.map(([n, l]) => { const v = parseInt(n, 10); const suf = n.replace(/^[0-9]+/, ''); return <div key={l}><b data-count={v} data-suffix={suf}>{n}</b><span>{l}</span></div>; })}
          </div>
        </div>
      </header>

      <section className="band" id="work" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head reveal">
            <h2>Case studies</h2>
            <p>Five products I've worked on at Wegile, each with the system behind it.</p>
          </div>
          <div className="cases">
            {cases.map((c, i) => (
              <article className="card case reveal" key={c.title} style={{ '--hue': c.hue }}>
                <div className="txt">
                  <div className="meta"><span className="num">{pad(i + 1)}</span><span className="k">{c.kind}</span></div>
                  <h3>{c.title}</h3>
                  <p className="sum">{c.sum}</p>
                  <ul>{c.pts.map(p => <li key={p}>{p}</li>)}</ul>
                  <div className="stack">{c.stack.map(t => <span key={t}>{t}</span>)}</div>
                  {c.url && <a className="link" href={c.url} target="_blank" rel="noreferrer">{host(c.url)} ↗</a>}
                </div>
                <div className="panel">{c.panel}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head reveal"><h2>More projects</h2><p>Smaller builds and products I've contributed to.</p></div>
          <div className="grid">
            {more.map(m => (
              <div className="card mini reveal" key={m.t} style={{ '--hue': m.hue }}>
                <div className="meta"><span className="k">{m.kind}</span></div>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
                <div className="stack">{m.s.map(t => <span key={t}>{t}</span>)}</div>
                {m.u && <a href={m.u} target="_blank" rel="noreferrer">{host(m.u)} ↗</a>}
              </div>
            ))}
          </div>
          <p style={{ color: 'var(--mute)', marginTop: 24 }}>
            Also at Wegile:{' '}
            {alsoAt.map(([n, u], i) => (
              <span key={n}><a href={u} target="_blank" rel="noreferrer">{n}</a>{i < alsoAt.length - 1 ? ', ' : '.'}</span>
            ))}
          </p>
        </div>
      </section>

      <section className="band" id="how" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head reveal"><h2>How I work</h2><p>Four habits I bring to every project.</p></div>
          <div className="rules">
            {rules.map(([h, p], i) => (
              <div className="card rule reveal" key={h}><div className="num">{pad(i + 1)}</div><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="experience" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head reveal"><h2>Experience</h2><p>Ten years, from PHP and CodeIgniter to Next.js, NestJS and serverless on AWS.</p></div>
          <div className="exp">
            {jobs.map((j, i) => (
              <div className="job reveal" key={j.co}>
                <div className="num">{pad(i + 1)}</div>
                <div>
                  <h3>{j.co}</h3>
                  <div className="when">{j.role} · {j.when}</div>
                  {j.now && <span className="tag">Current</span>}
                </div>
                <div><ul>{j.pts.map(p => <li key={p}>{p}</li>)}</ul></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="skills" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head reveal"><h2>Skills</h2></div>
          <div className="skills">
            {skills.map(s => (
              <div className={'card sk reveal' + (s.top ? ' top' : '')} key={s.h}>
                <h3>{s.h}</h3>
                <div className="chips">{s.items.map(t => <span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="card edu reveal">
            <div><b>Master of Computer Applications (MCA)</b><span>MAIMT Jagadhri, Kurukshetra University · 2015</span></div>
            <div><b>Bachelor of Computer Applications (BCA)</b><span>Asian Group of Colleges, CCS University · 2012</span></div>
          </div>
        </div>
      </section>

      <section className="band contact" id="contact">
        <div className="wrap">
          <div>
            <h2>Have a role or a product in mind?</h2>
            <p>I'm happy to talk about full-time roles and project work. Email or call me.</p>
            <div className="btns" style={{ marginTop: 28 }}>
              <a className="btn solid" href={'mailto:' + EMAIL}>Email me</a>
              <a className="btn" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
          <div className="links">
            <a href={'mailto:' + EMAIL}><span>Email</span><b>{EMAIL}</b></a>
            <a href={'tel:' + PHONE.replace(/\s/g, '')}><span>Phone</span><b>{PHONE}</b></a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer"><span>LinkedIn</span><b>vijay-rohila-0002ab101</b></a>
            <a href={RESUME} download><span>Resume</span><b>Download PDF</b></a>
          </div>
        </div>
      </section>

      <Motion />
      <footer className="band">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Vijay Kumar · Saharanpur, India</span>
          <span>Built with Next.js</span>
        </div>
      </footer>
    </>
  );
}
