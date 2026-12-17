import React from 'react'
import { CalendarCheck, PhoneCall, LayoutTemplate } from 'lucide-react'
import SectionHeading from './ds/SectionHeading'
import ValueProp from './ds/ValueProp'

// "Capture leads 24/7" section, shared by the homepage and the landing pages.
// `booking` is the thing being booked (consultation, survey, appointment...)
// and `who` is what you call the people booking (patients, customers...).
export default function CaptureSection({ booking = 'consultation', who = 'patients', tone = 'cream' }) {
  const items = [
    {
      icon: <LayoutTemplate size={26} />, tone: 'brand',
      title: 'A landing page that converts',
      text: 'Built for one job: turning ad clicks into enquiries. Clear offer, fast to load, and easy to act on from a phone.',
    },
    {
      icon: <CalendarCheck size={26} />, tone: 'accent',
      title: 'A booking form for online',
      text: `${who.charAt(0).toUpperCase() + who.slice(1)} book a ${booking} in a couple of minutes, any time of day, and get an instant confirmation and follow-up.`,
    },
    {
      icon: <PhoneCall size={26} />, tone: 'berry',
      title: 'An AI receptionist for phone calls',
      text: `Answers calls out of hours and common questions, then books the ${booking} or takes the details. Your team sees every call first thing in the morning.`,
    },
  ]
  return (
    <section className={`sec sec--${tone}`} id="capture">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Out-of-hours enquiries"
          title="Capture leads 24/7"
          subtitle="I build you the system that captures leads around the clock: a landing page that converts, a booking form for online, and an AI receptionist for phone calls. Nothing falls through the cracks."
        />
        <div className="grid-svc grid-svc--3" style={{ marginTop: 'var(--space-8)' }}>
          {items.map((c, i) => (
            <div className="svc-card svc-card--light" key={i}>
              <ValueProp align="center" icon={c.icon} iconTone={c.tone} title={c.title}>
                {c.text}
              </ValueProp>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
