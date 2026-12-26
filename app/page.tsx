import FunnelScripts from "./FunnelScripts";
import GoldRailDefs from "./GoldRailDefs";
import Testimonials from "./Testimonials";
import { offerActive, OFFER_ENDS_LABEL, priceLabel, REGULAR_PRICE_LABEL } from "./lib/price";

/* SANOBAR — high-ticket single-page funnel ("Instant Image Upgrade").
   One page, one action: apply for a one-to-one Instant Image Upgrade. Structure
   is the tgo-sreshtha book-a-call spine (Hero -> Who -> Problem -> Call structure
   -> What you get -> Testimonials -> FAQ -> Footer), rendered in the LOCKED
   sanobar-quiz skin by reusing the result-page component classes as a parts bin.
   Copy via NO-BRAINER, structure via SHAPE. [PENDING SANOBAR] = a real asset or
   figure still to land; honest placeholders only, never fabricated data. */

/* Every CTA on this page now goes to the consultation fee step, not straight to
   the calendar. /checkout takes the payment and then forwards to /book. */
const BOOK_HREF = "/checkout";

/* Re-render every minute, so the New Year price leaves the page when it ends. */
export const revalidate = 60;

/* The New Year price. Never its own box: in the hero it is the closing line of the
   audit card, at the finale it stands free between hairlines above the button. */
function OfferPrice({ finale }: { finale?: boolean }) {
  return (
    <div className={`hi-offer${finale ? " hi-offer--finale" : ""}`}>
      <div className="hi-offer-id">
        <span className="hi-offer-title">New Year Offer</span>
        <span className="hi-offer-end">Ends {OFFER_ENDS_LABEL}</span>
      </div>
      <div className="hi-offer-price"><s>{REGULAR_PRICE_LABEL}</s> <strong>{priceLabel()}</strong></div>
    </div>
  );
}

/* ---- inline line-icon helper ----
   Strokes reference #goldRail rather than currentColor, so every glyph on the
   page is lit on the same 135deg diagonal as the CTA and the border rails
   instead of sitting flat. The gradient is defined once, in ./GoldRailDefs, and
   must be present in the DOM for the reference to resolve. */
const I = (paths: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="url(#goldRail)" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {paths}
  </svg>
);

/* The #goldRail gradient and #monoIvory filter now live in ./GoldRailDefs, so
   /checkout can light its glyphs on the same diagonal. */

/* the big names, bolded wherever they appear (celebrities, brands, films). */
const BIG_NAMES = [
  "Rajkummar Rao", "Parineeti Chopra", "Priyamani", "Sharvari Wagh", "Jyothi Yarraji",
  "Martin Garrix", "Shah Rukh Khan", "Deepika Padukone", "Alia Bhatt", "Kriti Sanon",
  "Jim Sarbh", "Pankaj Tripathi", "Ajay Devgn", "Huma Qureshi", "Madhuri Dixit",
  "Virat Kohli", "Anushka Sharma", "Arijit Singh",
  "Parachute", "Kotak Mahindra", "Oppo", "American Tourister", "Santoor",
  "Gangubai Kathiawadi", "Mimi",
];
function highlightNames(text: string): React.ReactNode {
  const escaped = [...BIG_NAMES].sort((a, b) => b.length - a.length).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "g");
  return text.split(re).map((part, i) => (BIG_NAMES.includes(part) ? <strong className="rc-name" key={i}>{part}</strong> : part));
}

/* §2 authority: stats + the 4-part track arc + brand logos (real files). */
const CRED_STATS: { n: string; l: string }[] = [
  { n: "10+", l: "Years in fashion" },
  { n: "100+", l: "Campaigns, films & shoots" },
  { n: "200+", l: "Styling appointments at Broadway" },
];
const CRED_TRACK: { head: string; body: string }[] = [
  { head: "It all started in films", body: "Co-styled on film sets featuring Deepika Padukone, Alia Bhatt, Kriti Sanon, Jim Sarbh, Pankaj Tripathi, Ajay Devgn, Huma Qureshi & Madhuri Dixit, across blockbusters like Gangubai Kathiawadi and Mimi." },
  { head: "Then came the big brands", body: "Launched 100+ brand campaigns for names like American Tourister and Parachute, and shoots featuring Virat Kohli, Anushka Sharma and Arijit Singh." },
  { head: "A national first", body: "Launched India's first nationwide personal-shopper service, running on her own styling system, fully booked out in 15 days." },
  { head: "And now, you", body: "And now that same system reads you, one to one, in a private 30-minute consultation." },
];
const CRED_TRACK_ICONS: React.ReactNode[] = [
  I(<><rect x="3" y="7.5" width="18" height="12.5" /><circle cx="12" cy="13.7" r="3.1" /><path d="M8.5 7.5 10 5h4l1.5 2.5" /></>),
  I(<><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>),
  I(<><path d="M4 20.5h16" /><path d="M5.5 20.5V10.5l6.5-4 6.5 4v10" /><path d="M10 20.5v-5h4v5" /></>),
  I(<><circle cx="12" cy="7" r="3" /><path d="M6 20a6 6 0 0 1 12 0" /></>),
];

/* §4 call structure: what actually happens on the consultation, as an agenda. */
const AGENDA: { tag: string; title: string; desc: string }[] = [
  { tag: "Discovery", title: "Your world, and the rooms you walk into", desc: "We'll talk through your work, your days, and the moments where how you are seen matters most." },
  { tag: "Goal mapping", title: "How you want to be seen", desc: "We'll map where you want to land: the occasions, the rooms, the impression you want to make." },
  { tag: "Diagnosis", title: "Why your image hasn't caught up to your success", desc: "You'll learn why the usual fixes, pricier clothes or chasing trends, don't close the gap." },
  { tag: "The upgrade", title: "What happens if she takes you on", desc: "Nothing to learn. Nothing to follow. Sanobar does the styling herself. You just walk in looking the part." },
  { tag: "Fit check", title: "Whether it is right for you", desc: "This is not a pitch. If Sanobar is not right for what you need, she will say so plainly." },
];
const AGENDA_ICONS: React.ReactNode[] = [
  I(<><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></>),
  I(<><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.4" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>),
  I(<><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.8" /></>),
  I(<><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></>),
  I(<><circle cx="12" cy="12" r="9" /><path d="M8 12.4l2.6 2.6L16 9.5" /></>),
];

/* §5 what you walk away with: the Instant Image Upgrade deliverables. */
const LEAVE: { title: string; desc: string }[] = [
  { title: "Style Discovery", desc: "A full read of your proportions, colouring and how you want to be seen." },
  { title: "Korean Colour Analysis", desc: "Your exact palette, so every colour finally works for your skin, not against it." },
  { title: "Wardrobe Audit", desc: "What to keep, what to let go, and the gaps worth filling." },
  { title: "Grooming Direction", desc: "The finishing details most people miss, that quietly change how put-together you look." },
  { title: "Personal Shopping", desc: "The right pieces sourced for you, so you stop buying wrong." },
  { title: "Lookbook & Style Reports", desc: "Everything documented, so you dress right long after the call." },
];
const LEAVE_ICONS: React.ReactNode[] = [
  I(<><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.6" /></>),
  I(<><path d="M12 3.2a8.8 8.8 0 1 0 0 17.6c1.3 0 1.8-.9 1.8-1.8 0-1.4.9-1.9 1.9-1.9h.9a2.8 2.8 0 0 0 2.8-2.8c0-4.8-3.6-8.5-9.4-8.5Z" /><circle cx="7.6" cy="11" r="1" /><circle cx="12" cy="8" r="1" /><circle cx="16.3" cy="11" r="1" /></>),
  I(<><path d="M12 7.2a1.5 1.5 0 1 1 1.2 2.4c-.7.1-1.2.6-1.2 1.2" /><path d="M12 10.8 4.5 16.5h15z" /></>),
  I(<><circle cx="6" cy="7" r="2.1" /><circle cx="6" cy="17" r="2.1" /><path d="M7.7 8.3 20 17M7.7 15.7 20 7" /></>),
  I(<><path d="M6 8h12l-1 11H7L6 8z" /><path d="M9 8V6.4a3 3 0 0 1 6 0V8" /></>),
  I(<><rect x="5" y="3.5" width="14" height="17" rx="1" /><path d="M8.5 8h7M8.5 12h7M8.5 16h4" /></>),
];

/* §6 testimonials now live in app/Testimonials.tsx: a two-row wall of real
   poster cards, each opening its clip from R2. The clip list and the poster
   mapping live there, next to the component that uses them. */

/* §7 FAQ: objections in order; the first opens by default and carries the pill. */
const faq = (PRICE_LABEL: string): { q: string; a: React.ReactNode; most?: boolean }[] => [
  {
    q: "I do not have a style problem, I have no time. Is this even for me?",
    most: true,
    a: <>That is exactly who this is for. You are not meant to spend hours on this. The point of one conversation with Sanobar is that she does the reading and the thinking, and hands you a plan, so you never have to guess in the morning again.</>,
  },
  {
    q: "Is the Instant Image Upgrade a course I have to follow?",
    a: <>No. It is a done-for-you service. Sanobar does your colour analysis, goes through your wardrobe, shops the right pieces for you and puts every look together in your lookbook. You don&rsquo;t learn it. You wear it.</>,
  },
  {
    q: "Is Sanobar an image coach? Will she work on my body language?",
    a: <>No. Sanobar is a celebrity stylist, not an image coach, and she does not do body language. She finds your colours, goes through your wardrobe, shops the right pieces for you and puts every look together in your lookbook. You walk into every room looking the part, and people see the change before you say a word.</>,
  },
  {
    q: "Is this related to skincare or weight loss? Will she suggest products to use?",
    a: <>No. The Instant Image Upgrade is not medical. There is no skincare, no products to use and no weight loss. It is personal styling, meaning how you dress and present yourself. Sanobar finds your colours, goes through your wardrobe, shops the right pieces for you and puts every look together in your lookbook. Everything is built for your body as it is today.</>,
  },
  {
    q: "Will a stylist actually change how people see me?",
    a: <>Yes, and it is the fastest lever you have. People decide your level in the first few seconds, before you speak. Change what they see first, and you stop having to prove your level in every room.</>,
  },
  {
    q: "My body is not easy to dress. Will this work for me?",
    a: <>Your body is not the problem, and it never was. Any set of proportions can be dressed well once someone reads them properly. That reading is the whole job of the consultation, built around the body you actually have, not an ideal one.</>,
  },
  {
    q: "I already own expensive clothes, and someone shops for me. Why do I need this?",
    a: <>Because owning good pieces and being styled are not the same thing. A cupboard of expensive clothes with no single plan is exactly the problem this solves. Sanobar builds the plan that makes what you own, and what you buy next, finally work together for your body.</>,
  },
  {
    q: "I don't have 7 days free. Can this be done as per my availability?",
    a: <>Yes. The Instant Image Upgrade normally runs over 7 days. If you don&rsquo;t have 7 days at a stretch, Sanobar plans it as per your availability. You don&rsquo;t need to give a fixed duration. Scattered dates are fine.</>,
  },
  {
    q: "Is this a sales call in disguise? What does it cost?",
    a: <>No. It is {PRICE_LABEL} to hold your slot, and that is all the consultation costs. The first conversation is about you, and Sanobar will give you a real, honest read whether or not you ever work with her further. What that leads to afterward is entirely your call.</>,
  },
  {
    q: "Can I pay for the Upgrade in EMI?",
    a: <>Yes. The Instant Image Upgrade is available on easy EMI. You don&rsquo;t have to pay the full amount at once. The {PRICE_LABEL} audit is separate, and that is the only payment to book your slot.</>,
  },
  {
    q: "Why should I do this now?",
    a: <>Because the next room is already in your calendar. Every wedding, meeting and appearance you walk into before you fix this is one more where your image speaks a level below you, and you never get that first impression back. And Sanobar takes only 8 consultations a week.</>,
  },
];

/* hero offer-card items: circular icon badge + one line each. */
const HERO_CARD: { icon: React.ReactNode; text: string }[] = [
  { icon: I(<><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></>), text: "A celebrity stylist's honest feedback on what your image says about you" },
  { icon: I(<><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.6" /></>), text: "Exactly what is holding your personal image back, and why" },
  { icon: I(<><path d="M4 4h7l9 9-7 7-9-9z" /><circle cx="8.2" cy="8.2" r="1.1" /></>), text: "The direction that closes the gap between your success and your image" },
  { icon: I(<><rect x="5" y="3.5" width="14" height="17" rx="1" /><path d="M8.5 8h7M8.5 12h7M8.5 16h4" /></>), text: "A straight answer on whether her Instant Image Upgrade is right for you" },
];

/* hero logo strip: the language-independent trust hit, on the first screen.
   Static (not the §2 marquee) so it never competes with the CTA for the eye. */
const HERO_LOGOS: { name: string; src: string; scale?: number }[] = [
  { name: "Kotak Mahindra", src: "/images/logos/kotak.svg" },
  { name: "Tanishq", src: "/images/logos/tanishq.webp" },
  { name: "Oppo", src: "/images/logos/oppo.png" },
  { name: "Myntra", src: "/images/logos/myntra.png", scale: 1.45 },
  { name: "American Tourister", src: "/images/logos/american-tourister.svg" },
  { name: "Parachute", src: "/images/logos/parachute.png", scale: 1.55 },
];

export default function Page() {
  const PRICE_LABEL = priceLabel();
  const offer = offerActive();
  return (
    <main className="result hi">
      <GoldRailDefs />
      {/* ============ [1] HERO — two-column: text stack left, tall portrait
           right; stacks on mobile with the image between body and card ======= */}
      {offer ? (
        <a className="hi-ribbon" href={BOOK_HREF}>
          <span className="hi-ribbon-name">New Year Offer</span>
          <span className="hi-ribbon-price"><s>{REGULAR_PRICE_LABEL}</s> <strong>{PRICE_LABEL}</strong></span>
          <span className="hi-ribbon-end">Ends {OFFER_ENDS_LABEL}</span>
        </a>
      ) : null}
      <section className="r-band r-band--dark hi-hero">
        <div className="hi-hero-layout">
          <div className="hi-hero-intro">
            <span className="sec-eyebrow r-hero-eyebrow hi-eyebrow">The Bollywood Celebrity Stylist behind India&rsquo;s blockbuster films and campaigns asks:</span>
            <h1 className="hi-h1">
              Why do people half as successful as you look <em className="hi-turn">twice as expensive?</em>
            </h1>
            <p className="hi-sub">
              <span className="hi-hl">Sanobar Samir</span> has spent 10+ years styling leading actors and working on
              films and campaigns featuring <span className="hi-hl">Shah Rukh Khan, Deepika Padukone, Martin Garrix</span> and
              many of India&rsquo;s biggest names. In a private 30-minute <span className="hi-hl">Celebrity Image
              Audit</span>, she studies your personal image, identifies exactly what is holding it back, shows you how
              to fix it, and tells you honestly if you are a right fit for her personal styling service, the Instant Image Upgrade.
            </p>
          </div>

          <figure className="hi-hero-media">
            <span className="hi-hero-glow" aria-hidden="true" />
            <span className="hi-hero-imgclip">
              <picture>
                <img className="hi-hero-img" src="/images/hero_photo_v3.webp" alt="Sanobar Samir" width={1122} height={1402} />
              </picture>
            </span>
          </figure>

          <div className="hi-hero-offer">
            <div className="hi-hero-card">
              <span className="hi-card-eyebrow">Your 30-minute Celebrity Image Audit</span>
              <ul className="hi-card-list">
                {HERO_CARD.map((c, i) => (
                  <li key={i}>
                    <span className="hi-card-ic" aria-hidden="true">{c.icon}</span>
                    <span className="hi-card-txt">{c.text}</span>
                  </li>
                ))}
              </ul>
              <p className="hi-card-foot">The same eye behind India&rsquo;s biggest celebrities, now on you.</p>
              {offer ? <OfferPrice /> : null}
            </div>
            <a className="hi-cta-btn" href={BOOK_HREF}>Book your Celebrity Image Audit ({PRICE_LABEL}) <span className="arrow">&rarr;</span></a>
            <ul className="hi-cta-points">
              <li className="hi-cta-point">
                <span className="hi-cta-point-ic" aria-hidden="true">{I(<><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></>)}</span>
                <span className="hi-cta-point-txt">One-on-one with a Celebrity Stylist</span>
              </li>
              <li className="hi-cta-point">
                <span className="hi-cta-point-ic" aria-hidden="true">{I(<><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.6" /></>)}</span>
                <span className="hi-cta-point-txt">10+ Years Styling India&rsquo;s Stars</span>
              </li>
              <li className="hi-cta-point">
                <span className="hi-cta-point-ic" aria-hidden="true">{I(<><rect x="3" y="4.5" width="18" height="16" rx="1.4" /><path d="M3 9h18M8 3v3M16 3v3" /></>)}</span>
                <span className="hi-cta-point-txt">Only 8 Audits a Week</span>
              </li>
            </ul>
            <div className="hi-cta-why">
              <span className="hi-cta-why-lbl">Why {PRICE_LABEL}</span>
              <p className="hi-cta-why-txt">
                {offer ? (
                  <><strong>{PRICE_LABEL} is the New Year price.</strong> The audit goes back to {REGULAR_PRICE_LABEL} after {OFFER_ENDS_LABEL}. Sanobar still takes only 8 a week.</>
                ) : (
                  <><strong>{PRICE_LABEL} holds the slot.</strong> Sanobar takes 8 audits a week, so the time is blocked only for you.</>
                )}
              </p>
            </div>
          </div>
        </div>
        <div className="hi-hero-rail">
          <div className="hi-hero-stats">
            {CRED_STATS.map((s) => (
              <div className="hi-stat" key={s.l}>
                <span className="hi-stat-n">{s.n}</span>
                <span className="hi-stat-l">{s.l}</span>
              </div>
            ))}
          </div>
          <div className="hi-hero-logos">
            <span className="hi-hero-logos-lbl">As seen on</span>
            {/* same infinite slide as the §01 wall: the list is repeated 6x and the
                track travels -50%, so the second half lands exactly where the first
                began and the loop is seamless. Copies past the third are decorative,
                so they are hidden from screen readers. */}
            <div className="hi-hero-marquee">
              <div className="hi-hero-marquee-track">
                {Array.from({ length: 6 }).flatMap((_, g) =>
                  HERO_LOGOS.map((l, i) => (
                    <span className="hi-hero-logo" key={`${g}-${i}`} aria-hidden={g >= 3}>
                      <img className="hi-hero-logo-img" src={l.src} alt={l.name}
                           style={{ "--logo-scale": l.scale ?? 1 } as React.CSSProperties} />
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <span data-sticky-start aria-hidden="true" />

      {/* ============ [2] WHO IS DOING IT — authority (heaviest component) ============ */}
      <section className="r-band r-cred hi-who" aria-label="Who is doing this">
        <div className="r-inner">
          <div className="rc-top">
            <figure className="rc-portrait">
              <span className="rc-portrait-glow" aria-hidden="true" />
              <img className="rc-portrait-img" src="/images/about_portrait_v2.webp"
                   alt="Sanobar Samir" width={901} height={1126} loading="lazy" />
            </figure>
            <div className="rc-right">
              <header className="r-head rc-head reveal">
                <span className="r-index" aria-hidden="true">01</span>
                <span className="sec-eyebrow">The person behind your consultation</span>
              </header>
              <h2 className="rc-title">From Bhansali&rsquo;s sets to India&rsquo;s leading actors. Now that eye is on <em>your image</em>.</h2>
              <span className="rc-rule" aria-hidden="true" />
              <p className="rc-lead">
                The eye reading your image belongs to Sanobar Samir, one of the eyes behind how India&rsquo;s biggest
                names appear on screen. Across 10+ years she has personally styled leading actors and worked on films
                and campaigns that featured {highlightNames("Martin Garrix, Shah Rukh Khan, Deepika Padukone, Alia Bhatt, Kriti Sanon, Jim Sarbh, Pankaj Tripathi, Ajay Devgn, Huma Qureshi & Madhuri Dixit")}.
                That same eye is now on you, and on your image.
              </p>
            </div>
          </div>

          <div className="rc-track">
            <span className="rc-track-label">A track record that speaks for itself</span>
            <ol className="rc-steps">
              {CRED_TRACK.map((t, i) => (
                <li className={`rc-step reveal d${Math.min(i + 1, 6)}`} key={i}>
                  <span className="rc-step-ic" aria-hidden="true">{CRED_TRACK_ICONS[i]}</span>
                  <div className="rc-step-body">
                    <span className="rc-step-n">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="rc-step-h">{t.head}</h3>
                    <p className="rc-step-p">{highlightNames(t.body)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Closing turn. The section has spent itself listing what she has
              done; this is the one line that converts all of it into a promise
              to the reader, so it gets the page's strongest device: her world
              (dark oxblood) cutting into the cream band, and the payoff half in
              lit gold. */}
          <div className="rc-close reveal">
            {/* Back to the original single rule. The flanked-lozenge version
                was tried and pulled: at this size the rotated square reads as a
                stray dot rather than a fleuron, and it broke the rule into two
                short pieces that each looked like a fragment. One unbroken rail
                is the calmer mark and it matches the eyebrow rules elsewhere. */}
            <span className="rc-close-rule" aria-hidden="true" />
            <p className="rc-close-line">
              If Bollywood&rsquo;s superstars trust her with how they look,{" "}
              <em className="rc-close-turn">imagine how she&rsquo;ll make you look.</em>
            </p>
          </div>
        </div>
      </section>

      {/* ============ [3] THE REAL PROBLEM: built-success vs image-lag gap ============ */}
      <section className="r-band hi-problem reveal" id="problem" aria-label="The real problem">
        <div className="r-inner">

          {/* eyebrow (gold hairline under it) + title + sub */}
          <header className="r-head reveal">
            <span className="r-index" aria-hidden="true">02</span>
            <span className="sec-eyebrow pr-eyebrow">The real problem</span>
            <h2 className="r-h2">You built the success. Your <em>image</em> never caught up.</h2>
            <p className="r-sub">People don&rsquo;t question your ability. They question <em className="pr-gold">your level</em>.</p>
          </header>

          {/* before / after: how you're read today vs how you should be read */}
          <div className="r-panels pr-panels reveal">
            <div className="r-panel">
              <span className="pr-plabel">How you&rsquo;re read today</span>
              <ul className="pr-words">
                <li>Capable</li>
                <li>Experienced</li>
                <li>Trustworthy</li>
                <li>Hardworking</li>
              </ul>
              <span className="pr-pdiv" aria-hidden="true" />
              <span className="pr-tag">The person who still has to prove it.</span>
            </div>
            <span className="pr-turn" aria-hidden="true">
              {I(<><path d="M4 12h14" /><path d="M12.5 6l6 6-6 6" /></>)}
            </span>
            <div className="r-panel r-panel--dark">
              <span className="pr-plabel">How you should be read</span>
              <ul className="pr-words">
                <li>Senior</li>
                <li>Influential</li>
                <li>Decisive</li>
                <li>Respected</li>
              </ul>
              <span className="pr-pdiv" aria-hidden="true" />
              <span className="pr-tag">The person everyone expects to lead.</span>
            </div>
          </div>

          {/* pull quote: flanked by gold marks, hairline rules running out left & right */}
          <div className="pr-quote reveal">
            <div className="pr-quote-row">
              <span className="pr-quote-rule" aria-hidden="true" />
              <blockquote className="pr-quote-core">
                <span className="pr-quote-mark pr-quote-mark--open" aria-hidden="true">&ldquo;</span>
                <p className="pr-quote-q">Before you speak, the room already made a decision.</p>
                <span className="pr-quote-mark pr-quote-mark--close" aria-hidden="true">&rdquo;</span>
              </blockquote>
              <span className="pr-quote-rule" aria-hidden="true" />
            </div>
            <p className="pr-quote-sub">Your image answered <em className="pr-gold">first</em>.</p>
          </div>

          {/* bottom reframe bar: cream, hairline, solid gold left accent, vertical divider */}
          <div className="pr-bar reveal">
            <div className="pr-bar-col">
              <p className="pr-bar-lead">The problem was never your wardrobe.</p>
              <p className="pr-bar-turn"><em className="pr-gold">It was never built around you.</em></p>
            </div>
            <div className="pr-bar-col">
              <p className="pr-bar-muted">Most styling advice is made for generic body types, generic lifestyles, and generic people.</p>
              <p className="pr-bar-strong">This one is built around <em className="pr-gold">yours</em>.</p>
            </div>
          </div>

        </div>
      </section>

      {/* ============ [4] CALL STRUCTURE — the agenda ============ */}
      <section className="r-band hi-call" aria-label="What happens on the call">
        <div className="r-inner">
          <header className="r-head reveal">
            <span className="r-index" aria-hidden="true">03</span>
            <span className="sec-eyebrow">What the consultation is</span>
            <h2 className="r-h2">Here&rsquo;s What We&rsquo;ll Discuss During Your <em>Celebrity Image Audit</em>.</h2>
            <p className="r-sub">One to one with Sanobar herself, 30 minutes, just the two of you. Come exactly as you are; there is nothing to prepare.</p>
          </header>
          <div className="bp-steps-box">
            <ol className="bp-steps">
              {AGENDA.map((s, i) => (
                <li className={`bp-step reveal d${Math.min(i + 1, 6)}`} key={i}>
                  <span className="bp-step-ic" aria-hidden="true">{AGENDA_ICONS[i]}</span>
                  <div className="bp-step-body">
                    <span className="bp-step-n">{String(i + 1).padStart(2, "0")}<span className="bp-step-tag">{s.tag}</span></span>
                    <h3 className="bp-step-t">{s.title}</h3>
                    <p className="bp-step-d">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ============ [5] WHAT YOU WILL GET — the Instant Image Upgrade ============ */}
      <section className="r-band hi-get" aria-label="What you walk away with">
        <div className="r-inner">
          <header className="r-head reveal">
            <span className="r-index" aria-hidden="true">04</span>
            <span className="sec-eyebrow">What the upgrade includes</span>
            <h2 className="r-h2">Your personal <em>Instant Image Upgrade</em></h2>
            <p className="r-sub">A complete style upgrade, built only for you. Your colours, your wardrobe, your shopping and the plan to hold it all together, done for you by Sanobar.</p>
          </header>
          <ul className="bp-leave">
            {LEAVE.map((d, i) => (
              <li className={`bp-leave-item reveal d${Math.min(i + 1, 6)}`} key={i}>
                <span className="bp-leave-ic" aria-hidden="true">{LEAVE_ICONS[i]}</span>
                <h4 className="bp-leave-t">{d.title}</h4>
                <p className="bp-leave-d">{d.desc}</p>
              </li>
            ))}
          </ul>
          <div className="bp-bonus">
            <span className="bp-bonus-ic" aria-hidden="true">
              {I(<><path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4.5 19.5l1.4-4.4A7.5 7.5 0 1 1 20 11.5z" /><path d="M9 11h.01M12 11h.01M15 11h.01" /></>)}
            </span>
            <div className="bp-bonus-body">
              <span className="bp-bonus-eyebrow">Plus</span>
              <p className="bp-bonus-txt">Sanobar on WhatsApp throughout, for the moments you are unsure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ [6] TESTIMONIALS — proof ============ */}
      <section className="r-band r-testi hi-testi reveal" aria-label="People who stood where you stand">
        <div className="r-inner">
          <header className="rt-head">
            <span className="sec-eyebrow">People who stood where you stand</span>
            <h2 className="r-h2">Accomplished, and finally <em>seen</em></h2>
            <p className="rt-sub">Sanobar&rsquo;s appointment-only service, a first of its kind in India, booked out in fifteen days with a waiting list. Every person here was already successful. The only thing missing was an image that matched.</p>
          </header>
        </div>

        {/* two rows scrolling in opposite directions; full-bleed, so it sits
            outside .r-inner rather than being capped by its 720px measure */}
        <Testimonials />

        <div className="r-inner">
          <p className="rt-closing">Real moments from real consultations. No scripts, no actors, just people <em>seeing themselves differently</em>.</p>
        </div>
      </section>

      {/* ============ [7] FAQ ============ */}
      <section className="r-band hi-faq" aria-label="Before you apply">
        <div className="r-inner">
          <header className="r-head reveal">
            <span className="r-index" aria-hidden="true">06</span>
            <span className="sec-eyebrow">Before you apply</span>
            <h2 className="r-h2">Quick answers</h2>
          </header>
          <div className="faq">
            {faq(PRICE_LABEL).map((f, i) => (
              <details className={`faq-item reveal d${Math.min(i + 1, 6)}`} key={i} open={f.most}>
                <summary className="faq-q">
                  <span className="faq-q-text">{f.q}{f.most ? <span className="most-asked">Most asked</span> : null}</span>
                  <span className="faq-ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
                  </span>
                </summary>
                <div className="faq-a"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ [8] FOOTER — dark oxblood finale peak ============ */}
      <section className="r-band r-band--dark r-finale reveal" id="book" data-sticky-stop>
        <div className="r-inner">
          <span className="sec-eyebrow r-hero-eyebrow">Now let it tell the same story</span>
          <h2 className="r-finale-h">You already built the success. Now let your image <em>tell the same story</em>.</h2>
          <p className="r-finale-sub">
            At the next wedding, the next meeting, the next stage, be the one they remember, for exactly the right
            reasons. One conversation, and a plan built only for you.
          </p>
          {offer ? <OfferPrice finale /> : null}
          <a className="cta-btn" href={BOOK_HREF}>Book your Celebrity Image Audit ({PRICE_LABEL}) <span className="arrow">&rarr;</span></a>
          <ul className="hi-cta-points r-finale-points">
            <li className="hi-cta-point">
              <span className="hi-cta-point-ic" aria-hidden="true">{I(<><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></>)}</span>
              <span className="hi-cta-point-txt">One-on-one with a Celebrity Stylist</span>
            </li>
            <li className="hi-cta-point">
              <span className="hi-cta-point-ic" aria-hidden="true">{I(<><rect x="5" y="11" width="14" height="9" rx="1.4" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>)}</span>
              <span className="hi-cta-point-txt">10+ Years Styling India&rsquo;s Stars</span>
            </li>
            <li className="hi-cta-point">
              <span className="hi-cta-point-ic" aria-hidden="true">{I(<><rect x="3" y="4.5" width="18" height="16" rx="1.4" /><path d="M3 9h18M8 3v3M16 3v3" /></>)}</span>
              <span className="hi-cta-point-txt">Only 8 Audits a Week</span>
            </li>
          </ul>
          <div className="r-colophon">Your image should be as thought through as everything else you have built.</div>
        </div>
      </section>

      {/* sticky book bar — chrome, appears past the hero, hides at the finale */}
      <div className="hi-sticky" aria-hidden="true">
        <span className="hi-sticky-scarce"><span className="hi-sticky-dot" aria-hidden="true" />{offer ? `New Year offer ends ${OFFER_ENDS_LABEL} · ` : ""}Only 8 audits a week</span>
        <a className="hi-sticky-btn" href={BOOK_HREF}>Book your Celebrity Image Audit ({PRICE_LABEL}) <span className="arrow">&rarr;</span></a>
      </div>

      <FunnelScripts />
    </main>
  );
}
