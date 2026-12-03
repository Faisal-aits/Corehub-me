import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import Sectors from '../components/Sectors'
import { audiences } from '../content'
export default function SectorsPage() {
  return (
    <>
      <PageHead crumb="Sectors" path="/sectors" title="Built around the people who deliver projects." intro="Developers, contractors, consultants and designers rely on MSP to turn lighting specifications into installed, working results." />
      <Sectors />
      <section className="bg-stone/50 py-16"><div className="wrap grid gap-8 md:grid-cols-2"><div><h2 className="text-3xl">Who we work with</h2><Link to="/contact" className="btn btn-dark mt-6">Request a Quotation</Link></div>
        <ul className="grid gap-3 sm:grid-cols-2">{audiences.map(a => <li key={a} className="border border-line bg-white p-4 text-sm">{a}</li>)}</ul></div></section>
    </>
  )
}
