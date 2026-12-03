import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import { projects } from '../content'
const filters = ['All', 'Hospitality', 'Residential', 'Commercial', 'Developments']
export default function Ideas() {
  const [f, setF] = useState('All')
  const items = [...projects, ...projects]
  return (
    <>
      <PageHead crumb="Projects" path="/projects" title="Selected completed and ongoing projects." intro="Lighting supply, technical support and installation across hospitality, residential, commercial and large-scale developments in Saudi Arabia." />
      <section className="py-16"><div className="wrap">
        <div className="grid border border-line bg-white md:grid-cols-[1.2fr_1fr]"><div className="ph min-h-[300px]">FEATURED PROJECT PHOTO<br />Best completed project, wide shot, lights on</div>
          <div className="p-8"><p className="text-xs text-mute">[SECTOR] · [STATUS: COMPLETED / ONGOING]</p><h2 className="mt-2 text-3xl">[Project name]</h2><p className="mt-3 text-sm text-mute">[2–3 lines on the project: what MSP delivered and the result.]</p>
            <dl className="mt-5 grid grid-cols-[80px_1fr] gap-2 text-sm">{[['Client','[Client name, if approved]'],['Location','[City]'],['Scope','[Supply / technical support / installation]'],['Brands','[Brands used]'],['Year','[Year]']].map(([k, v]) => [<dt key={k} className="text-mute">{k}</dt>, <dd key={k + 'v'}>{v}</dd>])}</dl></div></div>
        <div className="mt-10 flex flex-wrap gap-2" role="tablist">{filters.map(x => <button key={x} role="tab" aria-selected={f === x} onClick={() => setF(x)} className={`btn !py-2 ${f === x ? 'btn-dark' : 'btn-line'}`}>{x}</button>)}</div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">{items.map((p, i) => <div key={i}><div className="ph aspect-[4/3]">PROJECT PHOTO</div><p className="mt-3 text-xs text-mute">{p.sector}</p><h3 className="text-lg">{p.name}</h3><p className="text-sm text-mute">[City] · [Scope]</p></div>)}</div>
        <p className="mt-6 text-xs text-mute">Each card opens a project detail view. Client names only with written approval.</p></div></section>
      <section className="bg-stone/50 py-14"><div className="wrap"><h2 className="mb-6 text-xs font-semibold text-mute">Clients we have served</h2><div className="grid grid-cols-3 gap-3 md:grid-cols-6">{Array.from({ length: 6 }, (_, i) => <div key={i} className="ph h-16">CLIENT LOGO</div>)}</div>
        <div className="mt-10 flex items-center justify-between border-t border-line pt-8"><h2 className="text-2xl">Have a project in mind?</h2><Link to="/contact" className="btn btn-dark">Discuss Your Project</Link></div></div></section>
    </>
  )
}
