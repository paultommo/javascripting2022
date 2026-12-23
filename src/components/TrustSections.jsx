import React, { useState } from 'react'
import { graphql, useStaticQuery } from 'gatsby'
import { Star } from 'lucide-react'
import SectionHeading from './ds/SectionHeading'
import TestimonialCard from './ds/TestimonialCard'
import MarqueeRow from './ds/MarqueeRow'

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

// "Trusted by brands" logo strip
export function ClientStrip() {
  return (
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
  )
}

// "Trusted by organisations" testimonial slider, fed by WordPress testimonials
export function TestimonialsSection() {
  const data = useStaticQuery(graphql`
    query TrustTestimonialsQuery {
      allWpTestimonial {
        edges {
          node {
            id
            title
            content
          }
        }
      }
    }
  `)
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
  )
}
