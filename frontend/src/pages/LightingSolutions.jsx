import { Link } from 'react-router-dom'
import { PageHead, Tags } from './_parts'
import { solutions } from '../content'
export default function LightingSolutions() {
  return (
    <>
      <PageHead crumb="Lighting Solutions" path="/lighting-solutions" title="The right lighting for every space and specification." intro="From architectural and decorative fixtures to outdoor, specialist lighting and controls, sourced from European and alternative international manufacturers to suit each project’s budget and specification." />
      {solutions.map(([t, d, tags], i) => (
        <section key={t} className="border-b border-line py-16"><div className={`wrap grid items-center gap-10 md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
          <div className="ph aspect-[4/3]">IMAGE: {t}</div>
          <div><span className="text-xs text-mute">{String(i + 1).padStart(2, '0')}</span><h2 className="mt-1 text-3xl md:text-4xl">{t}</h2><p className="mt-3 text-mute">{d}</p><h3 className="mt-5 text-sm font-semibold">{t === 'Specialist Lighting' ? 'Applications' : 'Typical products'}</h3><Tags items={tags} /><Link to="/contact" className="btn btn-line mt-6">Request a Quotation</Link></div></div></section>))}
      <section className="bg-stone/50 py-14"><div className="wrap flex flex-col justify-between gap-6 md:flex-row md:items-center"><div><h2 className="text-3xl">Flexible sourcing for every budget</h2><p className="mt-2 max-w-xl text-mute">European and alternative international options, matched to your project’s budget and specification without losing the design intent.</p></div><div className="flex gap-3"><Link to="/contact" className="btn btn-dark">Discuss Your Project</Link><Link to="/brands" className="btn btn-line">View Our Brands</Link></div></div></section>
    </>
  )
}
