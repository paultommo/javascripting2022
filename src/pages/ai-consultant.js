import React, { useState } from 'react'
import { graphql } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import { ArrowRight, Search, Workflow, Wrench, GraduationCap, Clock, FileQuestion, Wand2, Bot, Database, Code, Compass, Stethoscope, Rocket, Star, ChevronDown } from 'lucide-react'
import Layout from '../components/layout'
import SeoBasic from '../components/seo'
import Hero from '../components/Hero'
import Button from '../components/ds/Button'
import SectionHeading from '../components/ds/SectionHeading'
import ValueProp from '../components/ds/ValueProp'
import PortfolioCard from '../components/ds/PortfolioCard'
import TestimonialCard from '../components/ds/TestimonialCard'
import MarqueeRow from '../components/ds/MarqueeRow'

export const query = graphql`
  query AiConsultantQuery {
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

const CTA_HREF = "#contact"

const CLIENTS = [
  { name: 'Red Bull',   logo: '/logos/redbull.svg' },
  { name: 'Pepsi',      logo: '/logos/pepsi.svg' },
  { name: 'Fever-Tree', logo: '/logos/fever-tree.svg' },
  { name: 'BBC',        logo: '/logos/bbc.svg' },
  { name: 'Barclays',   logo: '/logos/barclays.svg' },
  { name: 'Unilever',   logo: '/logos/unilever.svg' },
  { name: 'Sky',        logo: '/logos/sky.svg' },
]

const FEATURED_TESTIMONIAL = {
  quote: 'Paul Tomlinson managed to create a miracle in such a short period of time - he redesigned an existing website into a more dynamic and user-friendly site. I am very appreciative of his professionalism, time and ingenuity.',
  name: 'Prof. Paul Spiegel',
  role: 'Director, Johns Hopkins Center for Humanitarian Health',
}

const ENTITIES = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#039;': "'", '&nbsp;': ' ',
  '&ldquo;': '“', '&rdquo;': '”', '&#8220;': '“', '&#8221;': '”',
  '&lsquo;': '\u2018', '&rsquo;': '\u2019', '&#8216;': '\u2018', '&#8217;': '\u2019',
  '&ndash;': '–', '&mdash;': '-', '&#8211;': '–', '&#8212;': '-',
}
const stripHtml = html => html.replace(/<[^>]*>/g, '').replace(/&[#\w]+;/g, e => ENTITIES[e] ?? e).trim()

const Stars = () => (
  <>
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={16} fill="currentColor" stroke="none" />
    ))}
  </>
)

const STATIC_TESTIMONIALS = [
  { quote: 'We have loved working with Paul - he has been really proactive and sought to get to the bottom of any challenge. His outputs are to the highest standard.', name: 'Gina Artzen', role: 'Gripped' },
  { quote: "We\u2019ve made a big impact on the organic performance of the site - a fresh start, and some impressive growth in organic traffic to go with it.", name: 'Sam Robinson', role: 'Whole of the Moon Marketing' },
  { quote: 'Paul was a pleasure to work with and was always happy to find a way of delivering what was required, even in the face of the occasional technical challenge!', name: 'Eddie May', role: 'Overdog Marketing' },
  { quote: 'Knowledgeable about his craft, prompt to respond and thorough throughout - he went over and above to ensure the client was happy.', name: 'Cath Harris', role: 'IPSA Consulting' },
  { quote: "Working with Paul was an absolute pleasure. He was exactly the right man for the job on a highly demanding project!", name: 'Steph Melodia', role: 'MD, Bloom Ltd' },
  { quote: "Reliability, listening to our needs and being able to translate them into functional tools fully characterise Paul\u2019s work.", name: 'Prof. Karl Blanchet', role: 'Geneva Centre of Humanitarian Studies' },
]

const PAINS = [
  {
    icon: <FileQuestion size={26} />, iconTone: "brand",
    title: "You don't know where to start.",
    text: "Every week there's a new tool and a new promise. Without someone who builds this stuff daily, it's hard to tell what's genuinely useful from what's hype."
  },
  {
    icon: <Clock size={26} />, iconTone: "cream",
    title: "Your team is buried in repetitive work.",
    text: "Enquiries to triage, emails to sort, quotes to chase, data to copy between systems. It's skilled people doing jobs a well-built workflow could do in seconds."
  },
  {
    icon: <Wand2 size={26} />, iconTone: "brand",
    title: "You've tried it and it didn't stick.",
    text: "A few ChatGPT experiments, a tool nobody uses, a pilot that fizzled out. Usually the tech wasn't the problem. The use case or the rollout was."
  },
]

const SERVICES = [
  {
    icon: <Search size={26} />, tone: "brand",
    title: "AI opportunity audit",
    text: "I look at how your business actually runs and find the three or four places AI will save real time or win real revenue. You get a ranked list with the effort and payoff of each, in plain English."
  },
  {
    icon: <Workflow size={26} />, tone: "accent",
    title: "Workflow automation",
    text: "Lead handling, follow-up, admin, reporting. I design and build the automations that take repetitive work off your team, and connect them to the tools you already use."
  },
  {
    icon: <Wrench size={26} />, tone: "berry",
    title: "Custom AI tools and apps",
    text: "Where off-the-shelf won't do, I build it: internal assistants, voice agents, customer-facing apps and products. I'm a developer, so what I recommend is what I can ship."
  },
  {
    icon: <GraduationCap size={26} />, tone: "sky",
    title: "Team training and rollout",
    text: "Practical sessions on using AI properly, with your own documents and processes. People leave knowing what to do on Monday morning."
  },
]

// TODO: replace the placeholder copy below with real outcomes for each project.
const WORK = [
  {
    category: "Website · Built with AI",
    title: "Monokl",
    meta: "Website designed and developed with AI.",
    image: "https://story-spinner-vvj7.temp-dns.com/wp-content/uploads/2026/10/monokl-logo-thumbnail-300x300-1.png",
    href: "/work/monokl/",
  },
  {
    category: "Website · Built with AI",
    title: "Progress Together",
    meta: "Website developed with AI.",
    image: "https://story-spinner-vvj7.temp-dns.com/wp-content/uploads/2026/08/progress-together-logo.png",
    href: "/work/progress-together/",
  },
  {
    category: "Voice AI",
    title: "AI receptionist demo",
    meta: "A working voice receptionist that answers calls, handles questions and books appointments.",
    href: "/ai-receptionist/",
  },
  {
    category: "Product · Built with AI",
    title: "Dopameany",
    meta: "A fun analogue product and brand that helps families reduce screen time. Prototype presented at the Inventor's Club, British Library.",
    image: "https://story-spinner-vvj7.temp-dns.com/wp-content/uploads/2026/12/dopameany-thumb.png",
    href: "/work/dopameany/",
  },
  {
    category: "App · In development",
    title: "Football game",
    meta: "A fun football game for Android and iOS, launching early in 2027.",
  },
]

const BUILT = [
  {
    icon: <Bot size={24} />, tone: "brand",
    title: "AI voice agents and automation",
    items: [
      "Built and configured a voice agent on Retell AI",
      "Wrote detailed system prompts for a specific use case",
      "Connected the agent to real actions through Make.com webhooks",
      "Integrated Google Calendar booking through automation",
      "Designed the persona, call flow, edge cases and fallbacks",
    ],
  },
  {
    icon: <Database size={24} />, tone: "accent",
    title: "Lead intelligence",
    items: [
      "Built a web scraping and scoring system for business leads",
      "Designed a multi-factor rubric with weighted criteria",
      "Automated CQC data extraction and company matching",
      "Built ad detection for the Meta pixel and Google Ads tag",
      "Read funnels for conversion signals",
    ],
  },
  {
    icon: <Code size={24} />, tone: "berry",
    title: "Web development",
    items: [
      "React, with several deployed projects",
      "Python: a Flask web server, SQLite and data processing",
      "HTML and CSS",
      "APIs and webhooks",
    ],
  },
  {
    icon: <Compass size={24} />, tone: "sky",
    title: "Product and strategy",
    items: [
      "Spotted a real market gap on my own",
      "Designed a go-to-market approach from scratch",
      "Built tooling to support my own sales process",
      "Worked through SaaS pricing, positioning and packaging",
    ],
  },
  {
    icon: <Stethoscope size={24} />, tone: "brand",
    title: "Healthcare and marketing know-how",
    items: [
      "Private healthcare: CQC, clinic types and patient journeys",
      "Ads, landing pages and funnels",
      "Cold outreach and the B2B sales process",
    ],
  },
  {
    icon: <Rocket size={24} />, tone: "accent",
    title: "Delivery",
    items: [
      "Led two complex website projects from concept to launch, covering scope, design, development and delivery",
      "Developed a consumer brand from scratch, Dopameany, including a physical prototype",
    ],
  },
]

const FAQS = [
  {
    q: "Do I need technical knowledge to work with you?",
    a: "No. I explain everything in plain English and focus on business outcomes: time saved, enquiries captured, costs cut."
  },
  {
    q: "What tools do you use?",
    a: "Whatever fits the job. That might be off-the-shelf automation tools, the latest language models or custom code. I'll recommend the simplest option that works and won't lock you in."
  },
  {
    q: "Is it safe to put my business data into AI?",
    a: "It depends on the tools and the setup. I choose providers with proper data protections, keep sensitive information out where it doesn't need to go and make sure you understand the trade-offs before anything is built."
  },
  {
    q: "Will AI replace my team?",
    a: "The projects I take on are about giving your people their time back for the work that needs them: relationships, judgement and craft."
  },
  {
    q: "How do you charge?",
    a: "The audit is a fixed price. Builds are scoped and quoted up front, so there are no open-ended invoices."
  },
  {
    q: "Who owns what you build?",
    a: "You do. Everything is set up in your accounts and documented, so you're never dependent on me."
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

function WorkPlaceholder({ label }) {
  return (
    <div style={{
      width: '100%', height: '100%', background: 'var(--near-black)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-5)',
    }}>
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.1rem', color: 'var(--magenta)', textAlign: 'center', lineHeight: 1.2 }}>{label}</span>
    </div>
  )
}

export default function AiConsultantPage({ data }) {
  const testimonials = data?.allWpTestimonial?.edges ?? []
  const [tstIdx, setTstIdx] = useState(0)
  const dragStart = React.useRef(null)
  const onDragStart = e => { dragStart.current = e.clientX ?? e.touches?.[0]?.clientX }
  const onDragEnd = (all, e) => {
    if (dragStart.current === null) return
    const dx = (e.clientX ?? e.changedTouches?.[0]?.clientX) - dragStart.current
    dragStart.current = null
    if (Math.abs(dx) < 40) return
    setTstIdx(i => dx < 0 ? (i + 1) % all.length : (i - 1 + all.length) % all.length)
  }

  return (
    <Layout hideNav>
      <SeoBasic
        title="AI Consultant & Developer for Small Businesses | Paul Tomlinson"
        description="Practical AI consulting from a developer who builds. I find where AI will save you time or win you customers, then build it. London-based and founder-led."
        url="https://paultommo.com/ai-consultant/"
      />

      {/* HERO */}
      <Hero
        eyebrow="AI Consultant & Developer · London"
        title="Creating effective AI solutions for businesses"
        body="I am an experienced developer who is not only fully embracing AI into my current work, but also using AI to move onwards and upwards to create new opportunities and push what I can create!"
        testimonial={{ quote: "Thank you so much for a successful launch of what is a great website!", attribution: "Shraddha Kaul, Progress Together" }}
        cta="Book a free 30-minute call"
        ctaHref={CTA_HREF}
        ctaSecondary="See my work"
        proof="Founder-led · Hands-on developer · Plain English"
        hideChips
        onPortfolio={() => {
          if (typeof document !== 'undefined') document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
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

      {/* CLIENT MARQUEE */}
      <section className="pt-strip">
        <p className="pt-strip__lbl">Trusted by brands</p>
        <MarqueeRow speed={26} gap={48} items={CLIENTS.map(({ name, logo }) => (
          <img
            key={name}
            src={logo}
            alt={name}
            className="pt-strip__logo"
            loading="lazy"
            style={name === 'Red Bull' ? { height: '78px' } : ['Pepsi', 'Sky'].includes(name) ? { height: '39px' } : undefined}
          />
        ))} />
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

      {/* STORY */}
      <section className="sec">
        <div className="container story">
          <p className="story__p">
            <strong>I build websites and products for businesses.</strong> I once owned a luxury chocolate business stocked in Selfridges and I'm now developing an anti-screen product for families, as well as my bread and butter work: helping clinics get more booked consultations from the same ad spend.
          </p>
          <p className="story__p">
            So I come at AI from the practical side. I want to know what's slowing you down and what's costing you customers, then work out which of that is worth automating.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sec sec--brand" id="how-it-works">
        <div className="container">
          <SectionHeading
            align="center"
            onDark
            eyebrow="Services"
            title="How I can help"
            subtitle="Start with an audit, or go straight to a build if you know what you need."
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
              Book a free 30-minute call
            </Button>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="sec" id="work">
        <div className="container">
          <SectionHeading eyebrow="Selected work" title="Things I've built" subtitle="Client projects and my own products." />
          <div className="grid-folio grid-folio--3">
            {WORK.map((w, i) => (
              <PortfolioCard
                key={w.title}
                title={w.title}
                category={w.category}
                categoryTone={i % 2 ? 'ink' : 'accent'}
                meta={w.meta}
                result={w.result}
                cta={w.href ? 'View project' : 'Coming soon'}
                ctaIcon={w.href ? <ArrowRight size={14} /> : undefined}
                href={w.href}
                image={w.image}
                imageAlt={w.title}
                imagePlaceholder={w.image ? undefined : <WorkPlaceholder label={w.title} />}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BUILT WITH AI */}
      <section className="sec sec--cream" id="built">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Hands-on experience"
            title="My AI skills"
            subtitle="The advice I give comes from things I've built and shipped myself."
          />
          <div className="grid-svc grid-svc--3">
            {BUILT.map((g) => (
              <div className="svc-card" key={g.title}>
                <ValueProp icon={g.icon} iconTone={g.tone} title={g.title}>
                  <ul style={{ margin: 0, paddingLeft: '1.1em', textAlign: 'left', display: 'grid', gap: '0.5em' }}>
                    {g.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </ValueProp>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="sec" id="testimonials">
        <div className="container">
          <SectionHeading align="center" eyebrow="Don't just take my word for it" title="Trusted by organisations" />
          {(() => {
            const all = [
              { quote: FEATURED_TESTIMONIAL.quote, name: FEATURED_TESTIMONIAL.name, role: FEATURED_TESTIMONIAL.role },
              ...(testimonials.length > 0
                ? testimonials
                    .filter(({ node }) => !node.title.toLowerCase().includes('spiegel'))
                    .map(({ node }) => ({ quote: stripHtml(node.content), name: node.title, role: '' }))
                : STATIC_TESTIMONIALS
              ),
            ]
            const t = all[tstIdx]
            return (
              <div
                className="pt-tst-slider"
                onMouseDown={onDragStart}
                onMouseUp={e => onDragEnd(all, e)}
                onTouchStart={onDragStart}
                onTouchEnd={e => onDragEnd(all, e)}
              >
                <TestimonialCard quote={t.quote} name={t.name} role={t.role} stars={<Stars />} />
                <div className="pt-tst-slider__dots">
                  {all.map((_, i) => (
                    <button
                      key={i}
                      className={`pt-tst-slider__dot${i === tstIdx ? ' pt-tst-slider__dot--active' : ''}`}
                      onClick={() => setTstIdx(i)}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            )
          })()}
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="container container--narrow">
          <SectionHeading align="center" eyebrow="Common questions" title="Common questions" />
          <div className="pt-faq">
            {FAQS.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* CLOSING CTA + FORM */}
      <section className="sec sec--brand" id="contact">
        <div className="container container--narrow">
          <SectionHeading
            align="center"
            onDark
            eyebrow="Free · No obligation"
            title="Let's find where AI will actually help"
            subtitle="Tell me a little about your business. On a 30-minute call I'll share where I think the quick wins are, whether or not we work together."
          />
          <form
            name="ai-consultant-call"
            method="POST"
            action="/thank-you/"
            data-netlify="true"
            className="pt-audit-form"
          >
            <input type="hidden" name="form-name" value="ai-consultant-call" />
            <label className="pt-audit-form__field">
              <span>Your name</span>
              <input type="text" name="name" required placeholder="Jane Smith" />
            </label>
            <label className="pt-audit-form__field">
              <span>Email</span>
              <input type="email" name="email" required placeholder="you@yourbusiness.co.uk" />
            </label>
            <label className="pt-audit-form__field">
              <span>What would you most like to fix or automate?</span>
              <input type="text" name="goal" placeholder="e.g. chasing quotes, answering the phone" />
            </label>
            <button type="submit" className="pt-btn pt-btn--accent pt-btn--lg pt-audit-form__submit">
              Book my free call <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>
    </Layout>
  )
}
