import React, { useState } from 'react'
import { graphql } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import { ArrowRight, Users, Clock, MessageCircle, TrendingDown, Reply, FileText, CalendarCheck, RefreshCw, ShieldCheck, ChevronDown, Bot, ShieldOff, Search } from 'lucide-react'
import Layout from '../components/layout'
import SeoBasic from '../components/seo'
import Hero from '../components/Hero'
import CaptureSection from '../components/CaptureSection'
import Button from '../components/ds/Button'
import SectionHeading from '../components/ds/SectionHeading'
import ValueProp from '../components/ds/ValueProp'
import CTABanner from '../components/ds/CTABanner'

export const query = graphql`
  query DentalImplantsQuery {
    allWpTestimonial {
      edges {
        node { id title }
      }
    }
  }
`

const AUDIT_HREF = "#audit"
const CTA_HREF = "#audit"

const PAINS = [
  {
    icon: <MessageCircle size={26} />, iconTone: "brand",
    title: "Enquiries come in. Consultations don't.",
    text: "Someone fills in your form at 11pm researching implants. By the time your team calls back the next afternoon, they've had three replies from clinics in Budapest and a WhatsApp from one in Warsaw."
  },
  {
    icon: <CalendarCheck size={26} />, iconTone: "cream",
    title: "They book, then they don't turn up.",
    text: "A no-show costs you a 45-minute consultation slot and often the patient. Most clinics have no reminders and no easy way to reschedule - so patients just disappear."
  },
  {
    icon: <Clock size={26} />, iconTone: "brand",
    title: "They take months to decide, and you go quiet.",
    text: "Patients often spend six to twelve months thinking about implants before committing. If you send one follow-up email and stop, the clinic that stayed in touch gets the treatment."
  },
  {
    icon: <TrendingDown size={26} />, iconTone: "cream",
    title: "You lose on price before you've explained why London is worth it.",
    text: "Patients see a Budapest package price before they ever speak to you. If your site doesn't answer 'why pay London prices?' early and clearly, most of them never ask."
  },
]

const SERVICES = [
  {
    icon: <Reply size={26} />, tone: "brand",
    title: "Every enquiry gets a reply in under a minute",
    text: "Missed calls, web forms and Instagram messages get an instant, personal-sounding reply with a link to book a consultation. Your team picks it up from there."
  },
  {
    icon: <FileText size={26} />, tone: "accent",
    title: "A consultation page that answers 'why London?'",
    text: "GDC-registered surgeons, UK aftercare, follow-up if anything goes wrong - answered on the page, before the price comparison with Eastern Europe starts."
  },
  {
    icon: <Clock size={26} />, tone: "berry",
    title: "Follow-up for the months they spend deciding",
    text: "A sequence that sends what patients want to know when they need it: the treatment timeline, what surgery day is like, finance options and real patient outcomes (within the advertising rules)."
  },
  {
    icon: <CalendarCheck size={26} />, tone: "sky",
    title: "Fewer no-shows",
    text: "Reminders and a short what-to-expect message before every consultation, with an easy way to reschedule instead of going quiet."
  },
  {
    icon: <RefreshCw size={26} />, tone: "brand",
    title: "The second treatment, handled",
    text: "Post-treatment check-in messages and prompts for implant maintenance, further restorative work and referrals - so patients come back without being chased."
  },
]

const COMPLIANCE = [
  "No guaranteed outcome claims. Your funnels book consultations - the clinical team makes promises, not the marketing.",
  "Before-and-after images and patient outcomes used within GDC advertising guidelines and ASA rules for dental treatment.",
  "Patient data handled as health data under UK GDPR. Treatment histories and clinical information sent through forms are protected accordingly.",
]

const FAQS = [
  {
    q: "Do you run our Google and Meta ads too?",
    a: "I focus on what happens after the click - the reply, the follow-up and the booking. I work alongside whoever runs your ads, or can recommend someone if you need them."
  },
  {
    q: "Who owns the ad accounts and the website?",
    a: "You do. Everything is set up in your name, and you keep it if we stop working together."
  },
  {
    q: "We already have an agency. Does this replace them?",
    a: "Not necessarily. Many clinics get the clicks but lose patients after the enquiry. I can fix that part and work alongside whoever runs your ads."
  },
  {
    q: "How do you handle patient data?",
    a: "All data is stored securely, access is limited to you and your team, and I'll sign a data processing agreement before we start."
  },
  {
    q: "Will our reception team know about the audit?",
    a: "Only if you tell them. For an honest picture, don't."
  },
  {
    q: "What does it cost?",
    a: "It depends on what needs fixing. The audit is free and gives you a clear picture - we can talk scope and cost from there."
  },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="pt-faq__item">
      <button className="pt-faq__q" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span>{q}</span>
        <ChevronDown size={18} className={`pt-faq__chevron${open ? ' pt-faq__chevron--open' : ''}`} />
      </button>
      {open && <p className="pt-faq__a">{a}</p>}
    </div>
  )
}

const TrafficFunnel = () => (
  <svg width="295" height="420" viewBox="0 0 295 420" fill="none" aria-hidden="true" style={{ display: 'block', maxWidth: '100%' }}>
    <path d="M10,10 L256,10 L232,65 L34,65 Z" fill="#FFDD00" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M256,10 L280,24 L256,79 L232,65 Z" fill="#C4A000" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"/>
    <text x="133" y="43" textAnchor="middle" fill="#111" fontSize="12" fontWeight="800" fontFamily="inherit" letterSpacing="0.06em">LOTS OF PAID TRAFFIC</text>
    <path d="M34,65 L232,65 L210,115 L56,115 Z" fill="#FF0066" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M232,65 L256,79 L234,129 L210,115 Z" fill="#AA0044" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"/>
    <text x="133" y="95" textAnchor="middle" fill="white" fontSize="11" fontWeight="700" fontFamily="inherit">✗  slow to reply</text>
    <path d="M56,115 L210,115 L191,160 L76,160 Z" fill="#00DDFF" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M210,115 L234,129 L215,174 L191,160 Z" fill="#0099BB" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"/>
    <text x="133" y="142" textAnchor="middle" fill="#111" fontSize="10" fontWeight="700" fontFamily="inherit">✗  wrong landing page</text>
    <path d="M76,160 L191,160 L173,200 L93,200 Z" fill="#FF6600" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M191,160 L215,174 L197,214 L173,200 Z" fill="#BB4400" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"/>
    <text x="133" y="184" textAnchor="middle" fill="white" fontSize="9" fontWeight="700" fontFamily="inherit">✗  no follow-up</text>
    <path d="M93,200 L173,200 L133,240 Z" fill="#FF6600" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M173,200 L197,214 L157,254 L133,240 Z" fill="#BB4400" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M133,253 L153,311 L214,312 L165,349 L183,407 L193,413 L175,355 L224,318 L163,317 L143,259 Z" fill="#CC1800" stroke="#111" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M133,253 L153,311 L214,312 L165,349 L183,407 L133,372 L83,407 L101,349 L52,312 L113,311 Z" fill="#FF2200" stroke="#111" strokeWidth="3" strokeLinejoin="round"/>
    <text x="133" y="325" textAnchor="middle" fill="white" fontSize="12" fontWeight="800" fontFamily="inherit">NOT ENOUGH</text>
    <text x="133" y="340" textAnchor="middle" fill="white" fontSize="9" fontWeight="700" fontFamily="inherit">CONSULTATIONS</text>
    <text x="133" y="355" textAnchor="middle" fill="white" fontSize="9" fontWeight="700" fontFamily="inherit">BOOKED</text>
  </svg>
)

export default function DentalImplantsPage() {
  return (
    <Layout hideNav>
      <SeoBasic
        title="Patient Acquisition for Dental Implant Clinics in London"
        description="More booked consultations for London dental implant clinics. Fast replies, long-cycle follow-up and fewer no-shows. Free enquiry audit."
        url="https://paultommo.com/dental-implants/"
      />

      {/* HERO */}
      <Hero
        eyebrow="Web Studio \xb7 Dental Implant Clinics"
        title="Your ads are working. Your follow-up isn't."
        body="Your clinicians do the hard part. I fix everything that happens before the consultation: the reply, the follow-up and the months someone spends deciding whether London is worth the price difference."
        testimonial={{ quote: "Thank you again for the website...it is already converting visitors into customers.", attribution: "Luka Ivic, Monokl" }}
        cta="Get a free video audit today"
        ctaHref={AUDIT_HREF}
        ctaSecondary="See how it works"
        proof="Founder-led \xb7 London-based \xb7 A patient of London private dentistry"
        hideChips
        onPortfolio={() => {
          if (typeof document !== 'undefined') document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
        }}
        heroImage={
          <StaticImage
            src="../images/paultomlinson.png"
            alt="Paul Tomlinson"
            className="pt-hero__photo"
            width={330}
            quality={90}
            placeholder="none"
          />
        }
      />

      {/* TRAFFIC REFRAME */}
      <section className="sec sec--brand">
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-10)', flexWrap: 'wrap', padding: 'var(--section-y) var(--gutter)' }}>
          <div style={{ flex: '1 1 300px' }}>
            <p style={{ fontSize: 'var(--fs-h2)', fontFamily: 'var(--font-display)', fontWeight: '900', color: '#fff', lineHeight: 'var(--lh-snug)', margin: 0 }}>
              You are already paying for traffic to your website.
            </p>
            <p style={{ fontSize: 'var(--fs-lead)', color: '#fff', opacity: 0.85, marginTop: 'var(--space-5)', marginBottom: 0 }}>
              I turn that traffic into more booked consultations - without increasing your ad spend.
            </p>
          </div>
          <div className="pt-funnel-wrap">
            <TrafficFunnel />
          </div>
        </div>
      </section>

      {/* PAINS */}
      <section className="sec" id="problem">
        <div className="container">
          <SectionHeading align="center" eyebrow="Sound familiar?" title="Sound familiar?" />
          <div className="grid-pains">
            {PAINS.map((p, i) => (
              <div className="pain" key={i}>
                <ValueProp icon={p.icon} iconTone={p.iconTone} title={p.title}>{p.text}</ValueProp>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONAL STORY */}
      <section className="sec">
        <div className="container story">
          <p className="story__p">
            <strong>I had a hair transplant in London.</strong> Not the same treatment, but the same kind of decision. The kind where you spend months on forums at midnight, compare clinics across four countries, and talk yourself in and out of it a dozen times before you enquire anywhere.
          </p>
          <p className="story__p">
            The clinic I chose wasn't the one with the best website. It was the one that replied quickly, explained things clearly, and made me feel like they'd done this a thousand times before I'd even booked a consultation. That's what made the difference. Not the price. Not the brochure.
          </p>
          <p className="story__p">
            Patients considering implants in London are making the same kind of decision. They're not just buying a clinical outcome. They're buying the feeling of not thinking about it anymore. And they're making that decision over six months of research before they contact anyone.
          </p>
          <p className="story__p">
            That's what I build for clinics now: the patient journey that makes London worth it.
          </p>
        </div>
      </section>

      {/* WHY NOW */}
      <section className="sec sec--grad">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Why now"
            title="Paid traffic is getting harder. Your site now has to be perfect."
            subtitle="Five shifts that make converting your paid traffic more important than ever."
          />
          <div className="grid-svc grid-svc--3" style={{ marginTop: 'var(--space-8)' }}>
            <div className="svc-card svc-card--light">
              <ValueProp icon={<Search size={26} />} iconTone="sky" title="Organic search is getting harder">
                Google now answers many searches directly on the page. Fewer people click through to clinic websites than they used to. That makes every paid click worth more - and converting them better even more important.
              </ValueProp>
            </div>
            <div className="svc-card svc-card--light">
              <ValueProp icon={<Bot size={26} />} iconTone="accent" title="AI is doing more of the ads work">
                Meta and Google now handle a lot of the targeting and bidding automatically. The gap between a good and an average ad campaign is shrinking. The gap between a good and a bad landing page is exactly the same as it always was.
              </ValueProp>
            </div>
            <div className="svc-card svc-card--light">
              <ValueProp icon={<ShieldOff size={26} />} iconTone="berry" title="Ads are reaching more of the wrong people">
                Since iOS14, ad targeting has got less accurate. More of your budget hits people who were never going to book. Your page needs to work harder for the ones who actually could.
              </ValueProp>
            </div>
          </div>
          <div className="grid-svc" style={{ marginTop: 'var(--space-6)' }}>
            <div className="svc-card svc-card--light">
              <ValueProp icon={<TrendingDown size={26} />} iconTone="brand" title="Click costs keep rising">
                Every year, Google and Meta clicks cost more. If you can get more bookings from the traffic you already pay for, you don't need to spend more. That's the goal.
              </ValueProp>
            </div>
            <div className="svc-card svc-card--light">
              <ValueProp icon={<Users size={26} />} iconTone="accent" title="More clinics are running ads">
                More clinics are advertising than ever before. That pushes click costs up. The clinics that win are the ones converting better after the click - not just spending more to get one.
              </ValueProp>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sec sec--brand" id="how-it-works">
        <div className="container">
          <SectionHeading
            align="center"
            onDark
            eyebrow="Here's what I do about it"
            title="Here's what I do about it"
            subtitle="More booked consultations, fewer no-shows, and patients who come back for further treatment."
          />
          <div className="grid-svc grid-svc--3">
            {SERVICES.map((s, i) => (
              <div className="svc-card" key={i}>
                <ValueProp onDark align="center" icon={s.icon} iconTone={s.tone} title={s.title}>
                  {s.text}
                </ValueProp>
              </div>
            ))}
          </div>
          <div className="sec__cta">
            <Button variant="accent" size="lg" href={CTA_HREF} iconRight={<ArrowRight size={16} />}>
              Get a free video audit today
            </Button>
          </div>
        </div>
      </section>

      {/* CAPTURE 24/7 */}
      <CaptureSection booking="consultation" who="patients" />

      {/* COMPLIANCE */}
      <section className="sec">
        <div className="container">
          <SectionHeading
            eyebrow="Built for a regulated industry"
            title="Dental implant marketing has rules most agencies don't know."
            subtitle="Everything I build is designed around them."
          />
          <ul className="pt-compliance-list">
            {COMPLIANCE.map((item, i) => (
              <li key={i} className="pt-compliance-list__item">
                <ShieldCheck size={20} style={{ color: 'var(--brand)', flexShrink: 0, marginTop: 2 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AUDIT OFFER */}
      <section className="sec" id="audit-offer">
        <div className="container container--narrow">
          <SectionHeading
            align="center"
            eyebrow="The free enquiry audit"
            title="I'll enquire at your clinic the way a real patient does"
            subtitle="Then send you a video showing exactly where you'd have lost me."
          />
          <ol className="pt-audit-steps">
            <li className="pt-audit-steps__item">
              <span className="pt-audit-steps__num">1</span>
              <p><strong>I enquire through your website, phone and Instagram.</strong> I stop before booking, so no clinician's time is wasted.</p>
            </li>
            <li className="pt-audit-steps__item">
              <span className="pt-audit-steps__num">2</span>
              <p><strong>I time everything:</strong> how long the first reply took, whether anyone followed up, and whether your process and pricing rationale were clear.</p>
            </li>
            <li className="pt-audit-steps__item">
              <span className="pt-audit-steps__num">3</span>
              <p><strong>You get a 5-minute video</strong> walking through what worked, what didn't and the first three things I'd fix.</p>
            </li>
          </ol>
          <p className="pt-audit-steps__note">No pitch deck and no obligation. If the fixes are obvious, make them yourself.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="container container--narrow">
          <SectionHeading align="center" eyebrow="Questions clinics ask" title="Questions clinics ask" />
          <div className="pt-faq">
            {FAQS.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* CLOSING CTA + FORM */}
      <section className="sec sec--brand" id="audit">
        <div className="container container--narrow">
          <SectionHeading
            align="center"
            onDark
            eyebrow="Free · No obligation"
            title="Let me show you in a video where your paid traffic is leaking"
            subtitle="Drop your website URL below. I'll go through your enquiry process the way a real patient would and send you a 5-minute video within 5 working days."
          />
          <form
            name="dental-implant-audit"
            method="POST"
            action="/thank-you/"
            data-netlify="true"
            className="pt-audit-form"
          >
            <input type="hidden" name="form-name" value="dental-implant-audit" />
            <label className="pt-audit-form__field">
              <span>Your clinic website</span>
              <input type="url" name="website" required placeholder="https://yourclinic.co.uk" />
            </label>
            <label className="pt-audit-form__field">
              <span>Where should I send the video?</span>
              <input type="email" name="email" required placeholder="you@yourclinic.co.uk" />
            </label>
            <button type="submit" className="pt-btn pt-btn--accent pt-btn--lg pt-audit-form__submit">
              Send me a free video audit <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>
    </Layout>
  )
}
