import { MessageCircle } from 'lucide-react'
import { PageHead } from './_parts'
import ContactForm from '../components/Contact'
import { contact, offices } from '../content'
export default function Contact() {
  return (
    <>
      <PageHead crumb="Contact Us" path="/contact" title="Tell us about your project." intro="Send your enquiry or drawings and our team will respond with options, technical support and a quotation." />
      <section className="py-16"><div className="wrap grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]"><ContactForm />
        <div className="space-y-4"><div className="bg-stone/60 p-6"><h2 className="mb-4 text-lg font-medium">Talk to our team</h2>
          {[['Phone', contact.phone], ['Email', contact.email], ['Working hours', 'Sunday–Thursday, 08:00–17:00']].map(([k, v]) => <div key={k} className="mb-3"><div className="text-xs text-mute">{k}</div><div className="font-display font-medium">{v}</div></div>)}
          <a href={contact.wa} className="btn btn-dark mt-2 w-full"><MessageCircle size={16} />Chat on WhatsApp</a></div>
          <div className="ph h-56">MAP: Embedded Google Map (head office)<br />share.google/rSfHbVRzed2YZzqye</div></div></div></section>
      <section className="bg-stone/50 py-14"><div className="wrap"><h2 className="mb-6 text-xs font-semibold text-mute">Our offices</h2><div className="grid gap-4 md:grid-cols-3">{offices.map(([c, a]) => <div key={c} className="bg-white p-5"><h3 className="text-lg">{c}</h3><p className="text-sm text-mute">{a}</p><p className="mt-2 text-xs text-mute">[Map link to confirm]</p></div>)}</div></div></section>
    </>
  )
}
