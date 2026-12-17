import React from 'react'
import { Link } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import { ArrowRight, MousePointerClick, CalendarCheck, TrendingUp, TrendingDown, Bot, ShieldOff, Users, Search, Scissors, Stethoscope, Leaf, Home } from 'lucide-react'
import Layout from '../components/layout'
import Hero from '../components/Hero'
import CaptureSection from '../components/CaptureSection'
import Button from '../components/ds/Button'
import SectionHeading from '../components/ds/SectionHeading'
import ValueProp from '../components/ds/ValueProp'
import CTABanner from '../components/ds/CTABanner'
import SeoBasic from '../components/seo'

const CTA_HREF = "mailto:hello@paultommo.com?subject=Hello Paul! I'd like a free audit"

const HOW = [
  {
    icon: <MousePointerClick size={26} />, tone: 'brand',
    title: 'Better ads',
    text: 'The right audience, the right message, and a landing page that follows through. So the people who click are the people most likely to book.',
  },
  {
    icon: <CalendarCheck size={26} />, tone: 'accent',
    title: 'A booking journey that converts',
    text: 'Most people who click an ad don\'t book straight away. A clear booking page, an instant confirmation, and a follow-up email keeps them moving until they do.',
  },
  {
    icon: <TrendingUp size={26} />, tone: 'berry',
    title: 'More consultations booked. Same budget.',
    text: 'You\'re already paying for the clicks. The goal is to get more consultations from the same budget - not spend more to get there.',
  },
]

const WHY_NOW = [
  {
    icon: <Search size={26} />, tone: 'sky',
    title: 'Organic search is getting harder',
    text: 'Google now answers many searches directly on the page. Fewer people click through to clinic websites than they used to. That makes every paid click worth more - and converting them better even more important.',
  },
  {
    icon: <Bot size={26} />, tone: 'accent',
    title: 'AI is doing more of the ads work',
    text: 'Meta and Google now handle a lot of the targeting and bidding automatically. The gap between a good and an average ad campaign is shrinking. The gap between a good and a bad landing page is exactly the same as it always was.',
  },
  {
    icon: <ShieldOff size={26} />, tone: 'berry',
    title: 'Ads are reaching more of the wrong people',
    text: 'Since iOS14, ad targeting has got less accurate. More of your budget hits people who were never going to book. Your page needs to work harder for the ones who actually could.',
  },
  {
    icon: <TrendingDown size={26} />, tone: 'brand',
    title: 'Click costs keep rising',
    text: 'Every year, Google and Meta clicks cost more. If you can get more bookings from the traffic you already pay for, you don\'t need to spend more. That\'s the goal.',
  },
  {
    icon: <Users size={26} />, tone: 'accent',
    title: 'More clinics are running ads',
    text: 'More clinics are advertising than ever before. That pushes click costs up. The clinics that win are the ones converting better after the click — not just spending more to get one.',
  },
]

const SECTORS = [
  {
    icon: <Scissors size={22} />,
    title: 'Hair transplant clinics',
    text: 'More booked consultations from Google and Meta - without losing London patients to Turkey.',
    href: '/hair-clinics/',
  },
  {
    icon: <Stethoscope size={22} />,
    title: 'Dental implant clinics',
    text: 'More booked consultations - without losing patients to Eastern Europe on price.',
    href: '/dental-implants/',
  },
  {
    icon: <Leaf size={22} />,
    title: 'Wellness businesses',
    text: 'More booked appointments for saunas, cold plunge studios, med spas and aesthetic clinics.',
    href: '/wellness-businesses/',
  },
  {
    icon: <Home size={22} />,
    title: 'Home services',
    text: 'More booked surveys for loft conversion, heat pump and home improvement businesses.',
    href: '#',
  },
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

export default function IndexPage() {
  return (
    <Layout>
      <SeoBasic
        title="More Consultations Booked from Paid Traffic | Paul Tomlinson"
        description="I help service businesses get more consultations booked from their paid ads - without increasing ad spend. Free audit."
        url="https://paultommo.com/"
      />

      {/* HERO */}
      <Hero
        eyebrow="Paid Traffic · Service Businesses · London"
        title="More consultations booked from the same ad spend"
        subtitle="For private medical clinics"
        testimonial={{ quote: "Thank you again for the website...it is already converting visitors into customers.", attribution: "Luka Ivic, Monokl" }}
        body="You're already paying for the clicks. I fix the ads and the booking journey so more of them turn into booked consultations - same budget, more consultations."
        cta="Get a free video audit today"
        ctaHref={CTA_HREF}
        ctaSecondary="See how it works"
        ctaSecondaryHref="#how"
        hideChips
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

      {/* REFRAME */}
      <section className="sec sec--brand">
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-10)', flexWrap: 'wrap', padding: 'var(--section-y) var(--gutter)' }}>
          <div style={{ flex: '1 1 300px' }}>
            <p style={{ fontSize: 'var(--fs-h2)', fontFamily: 'var(--font-display)', fontWeight: '900', color: '#111', lineHeight: 'var(--lh-snug)', margin: 0 }}>
              You are already paying for traffic to your website.
            </p>
            <p style={{ fontSize: 'var(--fs-lead)', color: '#fff', opacity: 0.85, marginTop: 'var(--space-5)', marginBottom: 0 }}>
              A big chunk of traffic doesn't turn into a booked consultation. I fix both sides - the ads and the journey after the click.
            </p>
          </div>
          <div className="pt-funnel-wrap">
            <TrafficFunnel />
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="sec" id="how">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="Fix the ads. Fix the journey. More consultations."
            subtitle="Most agencies do one or the other. I do both - so nothing falls between the cracks."
          />
          <div className="grid-svc grid-svc--3" style={{ marginTop: 'var(--space-8)' }}>
            {HOW.map((h, i) => (
              <div className="svc-card svc-card--light" key={i}>
                <ValueProp align="center" icon={h.icon} iconTone={h.tone} title={h.title}>
                  {h.text}
                </ValueProp>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPTURE 24/7 */}
      <CaptureSection />

      {/* WHY NOW */}
      <section className="sec sec--brand">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Why now"
            title="Paid traffic is getting harder. Your site now has to be perfect."
            subtitle="The clinics that will win are the ones that fix both sides - the ad and what happens after it."
          />
          <div className="grid-svc grid-svc--3" style={{ marginTop: 'var(--space-8)' }}>
            {WHY_NOW.slice(0, 3).map((w, i) => (
              <div className="svc-card svc-card--light" key={i}>
                <ValueProp icon={w.icon} iconTone={w.tone} title={w.title}>{w.text}</ValueProp>
              </div>
            ))}
          </div>
          <div className="grid-svc" style={{ marginTop: 'var(--space-6)' }}>
            {WHY_NOW.slice(3).map((w, i) => (
              <div className="svc-card svc-card--light" key={i}>
                <ValueProp icon={w.icon} iconTone={w.tone} title={w.title}>{w.text}</ValueProp>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec">
        <div className="container">
          <CTABanner
            eyebrow="Free audit"
            title="Find out where your paid traffic is leaking"
            subtitle="I'll look at your ads and your booking process and tell you the first three things I'd change. No sales pitch, no obligation."
            tone="cream"
            actions={
              <Button variant="primary" size="lg" href={CTA_HREF} iconRight={<ArrowRight size={16} />}>
                Get a free video audit today
              </Button>
            }
          />
        </div>
      </section>
    </Layout>
  )
}
