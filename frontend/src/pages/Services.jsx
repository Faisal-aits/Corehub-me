import { PageHead } from './_parts'
import Process from '../components/Process'
import { serviceDetail, enquiryProcess } from '../content'
export default function Services() {
  return (
    <>
      <PageHead crumb="Services" path="/services" title="Support at every stage of the project." intro="MSP provides a single point of contact for product sourcing, technical coordination, commercial proposals, supply and installation." />
      <section className="py-16"><div className="wrap grid gap-4 md:grid-cols-3">{serviceDetail.map(([t, d, l]) => <div key={t} className="border border-line bg-white p-6"><h3 className="text-lg font-medium">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p><ul className="mt-4 list-disc space-y-1 pl-4 text-sm text-mute">{l.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div></section>
      <Process steps={enquiryProcess} title="From enquiry to handover" />
    </>
  )
}
