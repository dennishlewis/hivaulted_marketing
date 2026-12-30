import Image from 'next/image';
import DemoTool from './demo-tool';

// New visitors start on the app's account form; the app root is the sign-in page.
const SIGNUP_URL = 'https://app.hivaulted.com/business';

const transformations = [
  ['Stay visible through busy weeks', 'Your business keeps showing up, even when posting never makes today’s list.'],
  ['Look polished everywhere', 'Every post follows your voice, colors, and style—without you opening a design tool.'],
  ['Make more of what already happens', 'A delivery, a happy customer, or today’s special becomes useful marketing.'],
  ['Keep the final say', 'You approve each post, or request a change, before it goes live.'],
];

const faqs = [
  ['Do I need to know anything about social media?', 'Not at all. HiVaulted is built for business owners who would rather focus on their actual work. Send a photo or a few words and we handle the post.'],
  ['Will the posts sound like me?', 'Yes. HiVaulted learns your tone, business, colors, and preferences so the finished content feels like your brand—not generic AI copy.'],
  ['Do posts publish without my approval?', 'No. Nothing is published until you approve that post. You can also request edits first.'],
  ['Where can I publish?', 'HiVaulted is designed to help you stay active on Instagram, Facebook, and LinkedIn from one simple workflow.'],
  ['Do I have to learn another complicated tool?', 'No. You can send ideas and review posts through familiar channels like text and email. The dashboard is there when you want the bigger picture.'],
  ['What if I don’t have an image?', 'No problem. HiVaulted can help you come up with post ideas and create or source imagery so you can keep your social media moving even when you don’t have a fresh photo ready.'],
  ['How does the $10 trial work?', 'The $10 trial applies only to the monthly plan. After 10 days, it automatically becomes the $29/month Founder plan. The annual plan does not include a trial; it begins immediately at $299/year.'],
];

const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };

const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': 'https://www.hivaulted.com/#organization', name: 'HiVaulted', url: 'https://www.hivaulted.com/', logo: 'https://www.hivaulted.com/hivaulted-logo.png', email: 'hello@hivaulted.com' },
    { '@type': 'WebSite', '@id': 'https://www.hivaulted.com/#website', name: 'HiVaulted', url: 'https://www.hivaulted.com/', publisher: { '@id': 'https://www.hivaulted.com/#organization' } },
    {
      '@type': 'SoftwareApplication',
      name: 'HiVaulted',
      url: 'https://app.hivaulted.com/',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: 'HiVaulted creates, brands and schedules social posts for small-business owners on Instagram, Facebook and LinkedIn, and publishes only the posts the owner approves, one by one, by text, email or dashboard.',
      publisher: { '@id': 'https://www.hivaulted.com/#organization' },
      offers: [
        { '@type': 'Offer', name: 'Founder monthly', price: '29', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Founder annual', price: '299', priceCurrency: 'USD' },
      ],
    },
  ],
};

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      <header className="site-header">
        <a href="#top" aria-label="HiVaulted home" className="brand-link"><Image src="/hivaulted-logo.png" alt="HiVaulted" width={1000} height={271} priority /></a>
        <nav aria-label="Primary navigation"><a href="#product">The product</a><a href="#how-it-works">How it works</a><a href="#demo">Try it</a><a href="#pricing">Pricing</a></nav>
        <a className="button button-small" href={SIGNUP_URL}>Get started</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Your behind-the-scenes social team</p>
          <h1>Your social media gets done.<br/><em>You get back to business.</em></h1>
          <p className="hero-lede">Send a photo or a few words. HiVaulted turns them into branded social posts you approve one by one, without another complicated routine.</p>
          <div className="hero-actions"><a className="button" href="#demo">Make a sample post <span aria-hidden="true">→</span></a><a className="text-link" href="#product">See the product</a></div>
          <ul className="reassurance"><li><b>✓</b> Instagram, Facebook &amp; LinkedIn</li><li><b>✓</b> Built around your brand</li><li><b>✓</b> You approve the work</li></ul>
        </div>
        <div className="hero-product" aria-label="HiVaulted post review workspace">
          <div className="hero-product-glow" />
          <Image src="/product/current-posts-interface.webp" alt="HiVaulted posts workspace showing social content ready to review, schedule, and approve" width={1525} height={1031} priority />
          <div className="product-float float-ready"><span>✓</span><p><strong>Review. Edit. Approve.</strong><small>The final say stays yours</small></p></div>
          <div className="product-float float-platforms"><b>f</b><b>◎</b><b>in</b><small>One calm place</small></div>
        </div>
      </section>

      <section className="outcome-strip" aria-label="What HiVaulted helps you accomplish"><span>Stay visible</span><i>✦</i><span>Look professional</span><i>✦</i><span>Remain top of mind</span><i>✦</i><span>Get your time back</span></section>

      <section className="product-section" id="product">
        <div className="product-intro">
          <div><p className="eyebrow"><span /> A look inside</p><h2>Not another tool to manage.<br/><em>A clearer way to stop managing social.</em></h2></div>
          <p>Open HiVaulted when you want the full picture: what is planned, what needs your approval, and what has already gone out. Everything else can happen through the familiar channels you already use.</p>
        </div>
        <div className="dashboard-frame"><div className="frame-bar"><i/><i/><i/><span>HiVaulted posts workspace</span></div><Image src="/product/current-posts-interface.webp" alt="HiVaulted application interface showing social post previews, schedule dates, and approval controls" width={1525} height={1031} /></div>
        <div className="product-details">
          <article><div className="product-detail-image"><Image src="/product/northstar/01-brand.webp" alt="HiVaulted Brand workspace" width={1440} height={900} /></div><span>01 · Your brand</span><h3>Teach it once</h3><p>Your story, visual identity, voice, audience, and content preferences guide every post.</p></article>
          <article><div className="product-detail-image"><Image src="/product/northstar/03-calendar.webp" alt="HiVaulted monthly content calendar" width={1440} height={900} /></div><span>02 · Your schedule</span><h3>See what is happening</h3><p>Review what is planned across Instagram, Facebook, and LinkedIn in one calm calendar.</p></article>
          <article><div className="product-detail-image"><Image src="/product/northstar/04-media.webp" alt="HiVaulted media library" width={1440} height={900} /></div><span>03 · Your media</span><h3>Keep the good stuff ready</h3><p>Your approved images stay organized and ready to become the next polished post.</p></article>
        </div>
        <p className="product-caption">Current HiVaulted interface shown with representative real estate content.</p>
      </section>

      <section className="problem-section">
        <div className="problem-lead"><p className="eyebrow"><span /> Built for real business days</p><h2>You’re not bad at social media.<br/><em>It’s just not your actual job.</em></h2></div>
        <div className="problem-copy"><p>Your customers need to see you. But between serving them, managing the books, answering messages, and doing the work itself, “make a post” keeps sliding to tomorrow.</p><p><strong>HiVaulted closes that gap.</strong> No midnight caption writing. No hashtag roulette. No five-tab circus. Just a steady, professional presence that does not depend on your spare time.</p></div>
        <figure className="problem-comparison">
          <div className="problem-comparison-scroll">
            <Image src="/product/social-media-workload-comparison.webp" alt="Comparison showing HiVaulted as the easiest social media management option to use, with the lowest burden for business owners" width={1500} height={844} />
          </div>
          <figcaption>Built for the result of social media—without making you operate it.</figcaption>
        </figure>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="section-heading"><p className="eyebrow"><span /> From your day to their feed</p><h2>Give us the spark.<br/>We handle the work. You approve each post.</h2><p>Bring a photo, choose an image, or start with nothing. HiVaulted helps turn it into a finished post.</p></div>
        <div className="journey-grid">
          <article><div className="journey-image journey-choice-visual" aria-label="Choose from uploading your own photo, selecting a stock image, or generating an image with AI"><div><Image src="/product/step-1.webp" alt="" width={1200} height={676} /><span>↑</span><strong>Upload</strong></div><div><Image src="/product/northstar/04-media.webp" alt="" width={1440} height={900} /><span>▦</span><strong>Stock</strong></div><div><Image src="/product/step-3.webp" alt="" width={1200} height={676} /><span>✦</span><strong>Create AI</strong></div></div><span>01</span><h3>Choose your visual</h3><p>Upload your own photo, choose a stock image, or create an AI-generated image.</p></article>
          {[
            ['/product/step-2.webp','02','HiVaulted creates the post','We create the caption and shape the content around your brand, voice, and preferences.'],
            ['/product/step-3.webp','03','Review and refine','Preview the finished post and make any edits you want.'],
            ['/product/step-4.webp','04','Approve and move on','Give each post a quick yes or request a change. Only the posts you approve go out.'],
          ].map(([src, number, title, copy]) => <article key={number}><div className="journey-image"><Image src={src} alt={`${title} in the HiVaulted workflow`} width={1200} height={676} /></div><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <div className="tiny-promise"><b>From your phone.</b><span>•</span>No design software.<span>•</span>No blank caption box.</div>
      </section>

      <section className="demo-section" id="demo"><div className="section-heading demo-heading"><p className="eyebrow"><span /> Try the actual idea</p><h2>See what your business<br/>could post next.</h2><p>Choose your business, share what you want to promote — or start with nothing — and watch one more thing come off your plate.</p></div><DemoTool /><p className="demo-privacy">No account needed. Your image and message are used only to create this demo post.</p></section>

      <section className="transformation-section"><div className="transformation-heading"><p className="eyebrow light"><span /> What changes</p><h2>Social stops nagging you.<br/><em>Your business keeps showing up.</em></h2></div><div className="transformation-grid">{transformations.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

      <section className="control-section"><div className="control-visual"><div className="message-bubble bubble-a"><span>H</span><p>Your Saturday post is ready. Want to send it?</p></div><div className="message-bubble bubble-b"><p>Make the first line warmer.</p></div><div className="message-bubble bubble-c"><span>H</span><p>Done. Approve this version?</p></div><Image className="approve-sticker" src="/product/just-approve.webp" alt="Just approve" width={441} height={159} /></div><div className="control-copy"><p className="eyebrow"><span /> Your brand. Your call.</p><h2>Hand off the work.<br/><em>Keep the judgment.</em></h2><p>HiVaulted removes the production work, not your control. Review by text or email, ask for changes like you would ask a person, and approve quickly once you trust the rhythm.</p><ul><li><b>✓</b> Your voice and visual identity built in</li><li><b>✓</b> Plain-English edits—no designer required</li><li><b>✓</b> Approval settings you can change anytime</li></ul></div></section>

      <section className="included-section"><div><p className="eyebrow"><span /> What HiVaulted handles</p><h2>The work between<br/>“we should post” and “it’s live.”</h2></div><div className="included-grid">{['Brand setup and voice','Post ideas when yours run dry','Image and caption creation','Approvals by text or email','Content scheduling','Publishing across key platforms'].map(item => <p key={item}><b>✓</b>{item}</p>)}</div></section>

      <section className="award-section"><div className="award-logo"><Image src="/ava-gold-winner.webp" alt="2026 AVA Digital Awards Gold Winner" width={600} height={577} /></div><div><p className="eyebrow"><span /> Recognized innovation</p><h2>Built by someone who understands what busy business owners are up against.</h2><p>HiVaulted founder Anne Archer was named 2026 AI Innovator of the Year for the Minnesota/Wisconsin region of Coldwell Banker Realty.</p><small>Awarded to Anne Archer. Independent of Coldwell Banker Realty.</small></div></section>

      <section className="pricing-section" id="pricing">
        <div className="section-heading">
          <p className="eyebrow"><span /> Founder pricing</p>
          <h2>Try it monthly.<br/>Or save more for the year.</h2>
          <p>Monthly gives you 10 days to try HiVaulted for $10. Annual skips the trial and gives you the deepest Founder discount from day one.</p>
        </div>
        <div className="pricing-grid">
          <article className="price-card">
            <p className="plan-kicker">Try it first</p>
            <h3>Monthly</h3>
            <div className="plan-status trial-status"><strong>$10</strong><span>for your first 10 days</span></div>
            <div className="price-savings"><del>$39/month</del><span>Founder price saves $10/month</span></div>
            <div className="price-label"><span>$29</span><small>/ month</small></div>
            <p>Pay $10 for the trial. After 10 days, your plan automatically continues at the $29 monthly Founder rate.</p>
            <ul><li>✓ Branded, ready-to-post content</li><li>✓ Caption and image creation</li><li>✓ Approval by text or email</li><li>✓ Publishing only the posts you approve</li></ul>
            <a href={SIGNUP_URL}>Start my 10-day trial — $10 <span>→</span></a>
          </article>
          <article className="price-card featured">
            <div className="popular-tag">Best Founder value</div>
            <p className="plan-kicker">Start and save</p>
            <h3>Annual</h3>
            <div className="plan-status annual-status"><strong>Starts immediately</strong><span>No trial period</span></div>
            <div className="price-savings"><del>$399/year</del><span>Founder price saves $100/year</span></div>
            <div className="price-label"><span>$299</span><small>/ year</small></div>
            <p>Choose annual and your Founder plan begins right away at $299 for the year. The annual plan does not include a trial.</p>
            <ul><li>✓ Everything in monthly</li><li>✓ $49 less than paying monthly</li><li>✓ Priority onboarding support</li><li>✓ One less monthly decision</li></ul>
            <a href={SIGNUP_URL}>Choose annual — $299/year <span>→</span></a>
          </article>
        </div>
        <p className="pricing-note"><strong>Founder pricing is limited to the first 500 customers.</strong><span>The $10, 10-day trial applies only to monthly. Annual begins immediately at $299/year with no trial period.</span></p>
      </section>

      <section className="faq-section"><div><p className="eyebrow"><span /> Good questions</p><h2>The things you’re probably wondering.</h2><p>Still curious? Write to <a href="mailto:hello@hivaulted.com">hello@hivaulted.com</a>. A real person will get back to you.</p></div><div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>＋</span></summary><p>{answer}</p></details>)}</div></section>

      <section className="final-cta"><div><p className="eyebrow light"><span /> Your business has enough to do</p><h2>Be worth remembering.<br/><em>Without remembering to post.</em></h2><p>Give HiVaulted a moment from your day. Get a polished, consistent social presence back.</p><div><a className="button button-green" href={SIGNUP_URL}>Take social off my plate <span>→</span></a><a href="#demo">Or make a sample post</a></div></div><div className="cta-stamp">POST<br/><span>SMARTER</span><small>RISE HIGHER</small></div></section>

      <footer><div className="footer-brand-row"><div><a href="#top" className="footer-logo"><Image src="/hivaulted-logo.png" alt="HiVaulted" width={1000} height={271} /></a><p>Social media support for people who would rather be doing their actual work.</p></div><div className="footer-recognition"><span>2026 Gold Winner</span><div><Image src="/ava-gold-winner.webp" alt="2026 AVA Digital Awards Gold Winner" width={600} height={577} /></div></div></div><nav><a href="#product">The product</a><a href="#how-it-works">How it works</a><a href="#demo">Demo</a><a href="#pricing">Pricing</a><a href="mailto:hello@hivaulted.com">Contact</a><a href="/privacy-policy">Privacy</a><a href="/terms-conditions">Terms</a></nav><div className="footer-bottom"><span>© 2026 HiVaulted™. All rights reserved.</span><span>Customized by you. Powered by thoughtful AI.</span></div></footer>
    </main>
  );
}
