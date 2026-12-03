import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
const filters = ['All brands', 'Architectural', 'Decorative', 'Outdoor', 'Controls']
export default function Brands() {
  const [f, setF] = useState('All brands')
  return (
    <>
      <PageHead crumb="Our Brands" path="/brands" title="International manufacturers we represent." intro="Direct relationships with established local and international lighting manufacturers, giving our clients access to the right product for every specification and budget." />
      <section className="py-16"><div className="wrap"><div className="flex flex-wrap items-center gap-2">{filters.map(x => <button key={x} aria-pressed={f === x} onClick={() => setF(x)} className={`btn !py-2 ${f === x ? 'btn-dark' : 'btn-line'}`}>{x}</button>)}<span className="ml-auto text-sm text-mute">[Number] brands</span></div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">{Array.from({ length: 12 }, (_, i) => <div key={i} className="border border-line bg-white"><div className="ph h-28 border-0">BRAND LOGO</div><div className="p-4"><h3 className="font-medium">[Brand name]</h3><p className="text-xs text-mute">[Country] · [Category]</p></div></div>)}</div>
        <p className="mt-5 text-xs text-mute">Official logo files to come from each manufacturer. Each card can link to the brand’s website or a downloadable catalogue.</p></div></section>
      <section className="bg-stone/50 py-14"><div className="wrap flex flex-col justify-between gap-5 md:flex-row md:items-center"><div><h2 className="text-3xl">Looking for a specific product?</h2><p className="mt-2 text-mute">Send us your specification or drawings and we will propose suitable options from our brand portfolio.</p></div><Link to="/contact" className="btn btn-dark">Request a Quotation</Link></div></section>
    </>
  )
}
