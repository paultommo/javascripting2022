import React, { useState } from 'react'
import { StaticImage } from 'gatsby-plugin-image'
import { ArrowRight, PhoneMissed, Moon, Voicemail, PhoneCall, CalendarCheck, MessageSquareText, Link2, ShieldCheck, ChevronDown } from 'lucide-react'
import Layout from '../components/layout'
import SeoBasic from '../components/seo'
import Hero from '../components/Hero'
import Button from '../components/ds/Button'
import SectionHeading from '../components/ds/SectionHeading'
import ValueProp from '../components/ds/ValueProp'
import { ClientStrip, TestimonialsSection } from '../components/TrustSections'

const DEMO_HREF = "#video"
const VIDEO_ID = "cVasfOoEBwY"

const PAINS = [
  {
    icon: <PhoneMissed size={26} />, iconTone: "brand",
    title: "Every missed call is a lost customer.",
    text: "Most people who get voicemail don't leave a message. They ring the next business on the list. If you're with a patient, a client or up a ladder, that's revenue going to a competitor."
  },
  {
    icon: <Moon size={26} />, iconTone: "cream",
    title: "Out-of-hours enquiries go nowhere.",
    text: "Plenty of people search and call in the evening or at the weekend, when nobody is there to answer. Your ads are still running. The phone just rings out."
  },
  {
    icon: <Voicemail size={26} />, iconTone: "brand",
    title: "Voicemail and call-back lists don't convert.",
    text: "By the time someone rings back, the lead has either booked elsewhere or forgotten why they called. Speed to answer decides who wins the booking."
  },
]

const FEATURES = [
  {
    icon: <PhoneCall size={26} />, tone: "brand",
    title: "Answers every call, instantly",
    text: "No hold music and no voicemail. Callers get a natural-sounding voice that picks up on the first ring, any time of day, including when your lines are busy."
  },
  {
    icon: <MessageSquareText size={26} />, tone: "accent",
    title: "Handles the questions you answer ten times a day",
    text: "Opening hours, prices, location, what to expect at a first visit. It's trained on your business, so the answers are yours."
  },
  {
    icon: <CalendarCheck size={26} />, tone: "berry",
    title: "Books straight into your diary",
    text: "It checks availability, offers times and confirms the booking, then sends the caller a text or email so they don't forget and don't no-show."
  },
  {
    icon: <Link2 size={26} />, tone: "sky",
    title: "Plugs into the tools you already use",
    text: "Calendar, CRM, email and Slack. Every call is logged with a summary and a transcript so your team knows exactly what was said before they pick up."
  },
  {
    icon: <ShieldCheck size={26} />, tone: "brand",
    title: "Knows when to hand over to a human",
    text: "Urgent or sensitive calls, or anyone who simply asks for a person, are passed to you straight away. It's there to support your team, and callers can always reach a person."
  },
]

const STEPS = [
  { t: "I map your calls.", d: "I look at why people ring you, what they ask and what you'd want to happen next. That becomes the script and the rules." },
  { t: "I build and train your receptionist.", d: "Voice, knowledge, booking rules and integrations, all set up in your own accounts." },
  { t: "I test it hard, then go live.", d: "You call it yourself first. I fix the awkward moments before a single customer hears it, then monitor early calls and tune it." },
]

const FAQS = [
  {
    q: "Will callers know it's an AI?",
    a: "I'm open about it. The voice is natural and conversational, but I'd always recommend it says it's an automated assistant. People are far more relaxed about it than you'd expect, especially when it answers straight away."
  },
  {
    q: "What happens if it can't answer something?",
    a: "It takes a message, flags it for your team and tells the caller what happens next. Urgent calls can be transferred to your mobile in real time."
  },
  {
    q: "Do I need to change my phone number?",
    a: "No. Calls are forwarded to the receptionist when you're busy, closed or don't answer in time, so your number stays exactly the same."
  },
  {
    q: "Which businesses is this right for?",
    a: "Any service business where a call often means a booking: clinics, trades, consultancies, salons and professional services."
  },
  {
    q: "Who owns it?",
    a: "You do. It's set up in your accounts and you keep it if we stop working together."
  },
  {
    q: "What does it cost?",
    a: "It depends on call volume and how many systems it connects to. Try the demo, then we'll talk through scope and price on a short call."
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

export default function AiReceptionistPage() {
  return (
    <Layout hideNav>
      <SeoBasic
        title="AI Receptionist Developer for Service Businesses | Paul Tomlinson"
        description="I build custom AI voice receptionists that answer every call, handle common questions and book appointments straight into your diary, 24/7. Hear a live demo."
        url="https://paultommo.com/ai-receptionist/"
      />

      {/* HERO */}
      <Hero
        eyebrow="AI Receptionist Developer · London"
        title="Never miss another call."
        body="I build AI voice receptionists that answer your phone 24/7, handle the routine questions and book appointments straight into your diary. Built around your business, not an off-the-shelf script."
        cta="Hear the live demo"
        ctaHref={DEMO_HREF}
        ctaSecondary="See how it works"
        proof="Founder-led · Built around your business · Your accounts, your data"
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

      {/* REFRAME */}
      <section className="sec sec--brand">
        <div className="container" style={{ padding: 'var(--section-y) var(--gutter)', maxWidth: 820 }}>
          <p style={{ fontSize: 'var(--fs-h2)', fontFamily: 'var(--font-display)', fontWeight: '900', color: '#fff', lineHeight: 'var(--lh-snug)', margin: 0 }}>
            You're paying to make the phone ring. Then nobody picks up.
          </p>
          <p style={{ fontSize: 'var(--fs-lead)', color: '#fff', opacity: 0.85, marginTop: 'var(--space-5)', marginBottom: 0 }}>
            An AI receptionist makes sure every call gets answered, every enquiry gets captured and every booking lands in your diary, whether it's 2pm or 2am.
          </p>
        </div>
      </section>

      <ClientStrip />

      {/* DEMO VIDEO */}
      <section className="sec" id="video">
        <div className="container container--narrow">
          <SectionHeading
            align="center"
            eyebrow="The demo"
            title="Hear it handle a real call"
            subtitle="This is my AI receptionist answering questions and booking an appointment."
          />
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', marginTop: 'var(--space-6)', border: '3px solid var(--ink-900)', borderRadius: 'var(--radius-lg, 16px)', overflow: 'hidden', boxShadow: '6px 6px 0 var(--ink-900)', background: 'var(--ink-900)' }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
              title="AI receptionist demo"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            />
          </div>
        </div>
      </section>

      {/* PAINS */}
      <section className="sec" id="problem">
        <div className="container">
          <SectionHeading align="center" eyebrow="The problem" title="Sound familiar?" />
          <div className="grid-pains">
            {PAINS.map((p, i) => (
              <div className="pain" key={i}>
                <ValueProp icon={p.icon} iconTone={p.iconTone} title={p.title}>{p.text}</ValueProp>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY A DEVELOPER */}
      <section className="sec">
        <div className="container story">
          <p className="story__p">
            <strong>I build voice agents from scratch around how your business actually runs.</strong>
          </p>
          <p className="story__p">
            I am an experienced web developer now fully focused on building AI receptionists for clinics.
          </p>
          <p className="story__p">
            I build fully bespoke receptionists where the receptionist's voice, questions and final outcomes (ie send the customer an SMS or add the consultation straight into your calendar) can all be perfectly designed for your business.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="sec sec--brand" id="how-it-works">
        <div className="container">
          <SectionHeading
            align="center"
            onDark
            eyebrow="What it does"
            title="What your receptionist does"
            subtitle="It answers the call, books the appointment and passes anything tricky to your team. Every call is logged."
          />
          <div className="grid-svc grid-svc--3">
            {FEATURES.map((s, i) => (
              <div className="svc-card" key={i}>
                <ValueProp onDark align="center" icon={s.icon} iconTone={s.tone} title={s.title}>
                  {s.text}
                </ValueProp>
              </div>
            ))}
          </div>
          <div className="sec__cta">
            <Button variant="accent" size="lg" href={DEMO_HREF} iconRight={<ArrowRight size={16} />}>
              Hear the live demo
            </Button>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec" id="process">
        <div className="container container--narrow">
          <SectionHeading align="center" eyebrow="The process" title="How we build it" />
          <ol className="pt-audit-steps">
            {STEPS.map((s, i) => (
              <li className="pt-audit-steps__item" key={i}>
                <span className="pt-audit-steps__num">{i + 1}</span>
                <p><strong>{s.t}</strong> {s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TestimonialsSection />

      {/* FAQ */}
      <section className="sec sec--cream">
        <div className="container container--narrow">
          <SectionHeading align="center" eyebrow="Common questions" title="Common questions" />
          <div className="pt-faq">
            {FAQS.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* DEMO + FORM */}
      <section className="sec sec--brand" id="demo">
        <div className="container container--narrow">
          <SectionHeading
            align="center"
            onDark
            eyebrow="Free · No obligation"
            title="Hear it answer a real call"
            subtitle="Leave your number and the type of business you run. My demo receptionist will ring you, set up for your industry, so you can hear exactly how it would sound for your customers."
          />
          {/* TODO: add a click-to-call demo number here once the demo line is live */}
          <form
            name="ai-receptionist-demo"
            method="POST"
            action="/thank-you/"
            data-netlify="true"
            className="pt-audit-form"
          >
            <input type="hidden" name="form-name" value="ai-receptionist-demo" />
            <label className="pt-audit-form__field">
              <span>Your business</span>
              <input type="text" name="business" required placeholder="e.g. Marylebone Dental Practice" />
            </label>
            <label className="pt-audit-form__field">
              <span>Mobile number for the demo call</span>
              <input type="tel" name="phone" required placeholder="07..." />
            </label>
            <label className="pt-audit-form__field">
              <span>Email</span>
              <input type="email" name="email" required placeholder="you@yourbusiness.co.uk" />
            </label>
            <button type="submit" className="pt-btn pt-btn--accent pt-btn--lg pt-audit-form__submit">
              Contact me for a demo <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>
    </Layout>
  )
}
