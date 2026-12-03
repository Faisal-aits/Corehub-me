import { PageHead } from './_parts'
import { offices } from '../content'
export default function About() {
  return (
    <>
      <PageHead crumb="About MSP" path="/about" title="Bringing international lighting expertise to the Saudi market." intro="Modern Specialties for Projects (MSP) is a Saudi lighting solutions and project supply company, established in 2024 and operating from Riyadh, Jeddah and Dammam." />
      <section className="py-20"><div className="wrap grid gap-10 md:grid-cols-2"><div className="ph aspect-square">IMAGE: MSP team on site or office interior (real photo, to be supplied)</div>
        <div className="space-y-4 text-mute"><h2 className="text-3xl text-ink md:text-4xl">Closing the gap between global manufacturers and Saudi projects</h2>
          <p>MSP’s founders saw a growing demand for specialised lighting in Saudi Arabia, particularly in hospitality, luxury residential and major development projects, and a gap between that demand and the international manufacturers who could meet it.</p>
          <p>MSP was established to close that gap: international products and lighting expertise, supported by local technical and project teams.</p>
          <p>Our management brings experience with international lighting brands and major hospitality and development projects, combining commercial knowledge with technical understanding.</p></div></div></section>
      <section className="bg-stone/50 py-16"><div className="wrap"><h2 className="mb-8 text-3xl">Vision, values and capabilities</h2><div className="grid gap-4 md:grid-cols-3">
        {[['Vision',['[Vision statement to be confirmed by MSP]']],['Values',['Quality without compromise','Competitive, transparent pricing','Long-term client relationships','[Additional value to confirm]']],['Capabilities',['Architectural & decorative lighting','Lighting calculations & shop drawings','Supply & installation','Lighting controls integration']]].map(([t, l]) => <div key={t} className="bg-white p-6"><h3 className="mb-3 text-lg font-medium">{t}</h3><ul className="space-y-1.5 text-sm text-mute">{l.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div></div></section>
      <section className="py-20"><div className="wrap"><h2 className="mb-8 text-3xl">The people behind MSP</h2><div className="grid gap-6 md:grid-cols-3">
        {[['Mr. Salem Basudan','Chief Executive Officer'],['[Partner name]','Co-founding Partner'],['[Partner name]','Co-founding Partner']].map(([n, r], i) => <div key={i}><div className="ph aspect-square">PORTRAIT<br />Professional headshot</div><h3 className="mt-3 text-lg">{n}</h3><p className="text-sm font-medium">{r}</p><p className="text-sm text-mute">[Short bio, 2–3 lines, to be supplied]</p></div>)}</div></div></section>
      <section className="bg-stone/50 py-16"><div className="wrap"><h2 className="mb-8 text-3xl">Three cities, one team</h2><div className="grid gap-4 md:grid-cols-3">{offices.map(([c, a]) => <div key={c} className="bg-white"><div className="ph h-36">CITY / OFFICE IMAGE</div><div className="p-5"><h3 className="text-lg">{c}</h3><p className="text-sm text-mute">{a}</p></div></div>)}</div></div></section>
    </>
  )
}
