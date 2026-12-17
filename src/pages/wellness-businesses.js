import React from 'react'
import { graphql } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import { ArrowRight, Flame, TrendingUp, TrendingDown, Users, Clock, Palette, Code2, Bot, Gauge, ShieldOff, Search } from 'lucide-react'
import Layout from '../components/layout'
import SeoBasic from '../components/seo'
import Hero from '../components/Hero'
import CaptureSection from '../components/CaptureSection'
import Button from '../components/ds/Button'
import SectionHeading from '../components/ds/SectionHeading'
import ValueProp from '../components/ds/ValueProp'
import CTABanner from '../components/ds/CTABanner'

export const query = graphql`
  query WellnessBusinessQuery {
    allWpTestimonial {
      edges {
        node {
          id
          title
          content
          featuredImage {
            node { mediaItemUrl }
          }
        }
      }
    }
  }
`

const CTA_HREF = "mailto:hello@paultommo.com?subject=Hello Paul! Let's have a chat"
const CONSULT_HREF = "mailto:hello@paultommo.com?subject=Hello Paul! I'd like a free consultation"

const PAINS = [
  { icon: <Flame size={26} />, iconTone: "brand", title: "Your experience is world-class. Your website isn’t.", text: "Clients walk into your sauna, spa or studio and love it. But your website is letting you down before they even get there - losing you bookings to competitors who look better online." },
  { icon: <TrendingUp size={26} />, iconTone: "cream", title: "You have quiet slots you can’t fill", text: "Tuesday afternoon. That 8am slot. Every empty appointment is revenue gone. People are already searching for what you offer - they just aren’t finding you, or aren’t booking when they do." },
  { icon: <Users size={26} />, iconTone: "brand", title: "Enquiries come in and then go cold", text: "Someone fills in your contact form or DMs you on Instagram - and then nothing. Wait more than an hour to reply and they’ve already booked elsewhere." },
  { icon: <Clock size={26} />, iconTone: "cream", title: "You’re too busy running the business to fix this", text: "You’re a practitioner, not a marketer. You shouldn’t have to think about any of this - that’s what I’m here for." },
]

const SERVICES = [
  { icon: <Palette size={26} />, tone: "brand", title: "A website that earns its keep", text: "A website that looks as good as your business actually is - and turns visitors into bookings, not just admirers." },
  { icon: <Bot size={26} />, tone: "accent", title: "Every enquiry gets a reply in under a minute", text: "Miss a call or a contact form at 9pm? It gets a text back immediately. No lead goes cold because you were with a client." },
  { icon: <Code2 size={26} />, tone: "berry", title: "Quiet slots filled without lifting a finger", text: "I set up the follow-up so that every person who doesn’t book straight away gets a gentle nudge - automatically, at the right time." },
  { icon: <Gauge size={26} />, tone: "sky", title: "Clients who come back without being chased", text: "Post-visit messages, re-booking reminders, membership prompts. It feels personal. It runs on its own." },
]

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

export default function WellnessBusinessPage() {
  return (
    <Layout hideNav>
      <SeoBasic
        title="More bookings for your wellness business"
        description="I help saunas, cold plunge studios, med spas and aesthetic clinics in London turn their website into a booking machine - without spending more on ads."
      />

      {/* HERO */}
      <Hero
        eyebrow="Web Studio \xb7 Wellness Businesses"
        title="Your ads are working. Your follow-up isn't."
        testimonial={{ quote: "Thank you again for the website...it is already converting visitors into customers.", attribution: "Luka Ivic, Monokl" }}
        body="You’ve built an incredible experience - a sauna, a cold plunge studio, a med spa, a wellness clinic. Now let’s make sure every person who finds you online actually books - and comes back."
        cta="Get a free video audit today"
        ctaHref={CTA_HREF}
        hideChips
        onPortfolio={() => {
          if (typeof document !== 'undefined') document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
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
              I turn that traffic into more calls and booked appointments - without increasing your ad spend.
            </p>
          </div>
          <div className="pt-funnel-wrap">
            <TrafficFunnel />
          </div>
        </div>
      </section>

      {/* CREDIBILITY */}
      <section className="sec">
        <div className="container story">
          <p className="story__p">
            <strong>I previously owned a luxury chocolate business stocked in Selfridges and Harvey Nichols.</strong> I sold online and through wholesale, ran subscriptions, and handled everything from packaging and product development to the website and email marketing.
          </p>
          <p className="story__p">
            That experience taught me what high-end service and product businesses actually need online - not just technically, but commercially. I know what makes a customer book, what makes them come back, and what makes them leave without saying why.
          </p>
          <p className="story__p">
            I work with wellness businesses across London on exactly this - the gap between the click and the booking. I’m a solo operator, so you deal directly with me from the first conversation to the fix, and beyond.
          </p>
          <StaticImage
            src="../images/cocoahernando-markets.jpeg"
            alt="Paul at a market stall"
            layout="fullWidth"
            quality={85}
            style={{ marginTop: "var(--space-8)", border: '3px solid #111', boxShadow: '6px 6px 0 #111' }}
          />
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
                Google now answers many searches directly on the page. Fewer people click through to wellness websites than they used to. That makes every paid click worth more - and converting them better even more important.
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
              <ValueProp icon={<Users size={26} />} iconTone="accent" title="More businesses are running ads">
                More wellness businesses are advertising than ever before. That pushes click costs up. The ones that win are the ones converting better after the click - not just spending more to get one.
              </ValueProp>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sec sec--brand" id="services">
        <div className="container">
          <SectionHeading
            align="center"
            onDark
            eyebrow="Here's what I do about it"
            title="Here's what I do about it"
            subtitle="More bookings, fewer no-shows, and clients who keep coming back - all under one roof."
          />
          <div className="grid-svc">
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
      <CaptureSection booking="appointment" who="clients" />

      {/* CTA */}
      <section className="sec">
        <div className="container">
          <CTABanner
            eyebrow="Let's build"
            title="Let’s turn your website into your best booking tool"
            subtitle="Free 15-minute call - I’ll tell you exactly what I’d fix first."
            actions={
              <Button variant="accent" size="lg" href={CONSULT_HREF} iconRight={<ArrowRight size={16} />}>
                Let’s have a chat
              </Button>
            }
          />
        </div>
      </section>
    </Layout>
  )
}
