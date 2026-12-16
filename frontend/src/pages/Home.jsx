import SEO from '../components/SEO'
import Hero from '../components/Hero'
import Work from '../components/Work'
import Sectors from '../components/Sectors'
import Process from '../components/Process'
import Philosophy from '../components/Philosophy'
import Contact from '../components/Contact'
import { goTo } from '../components/Navbar'
import { useLang } from '../i18n'
export default function Home() {
  const { t } = useLang()
  return (
    <>
      <SEO path="/" description={t.seo.homeDescription} />
      <Hero />
      <section id="about" className="relative z-10 bg-white py-20 md:py-28"><div className="wrap grid items-center gap-10 md:grid-cols-2">
        <div className="ph aspect-square">{t.about.imageTitle}<br />{t.about.imageDesc}</div>
        <div><h2 className="text-3xl md:text-5xl">{t.about.title}</h2>
          <div className="mt-5 max-w-lg space-y-3 text-mute">{t.about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>
          <div className="mt-8 grid max-w-lg grid-cols-2 gap-6"><div className="border-t-2 border-crimson pt-3"><h3 className="text-sm font-semibold">{t.about.visionTitle}</h3><p className="mt-1 text-sm text-mute">{t.about.visionBody}</p></div><div className="border-t-2 border-ink pt-3"><h3 className="text-sm font-semibold">{t.about.approachTitle}</h3><p className="mt-1 text-sm text-mute">{t.about.approachBody}</p></div></div></div></div></section>
      <section id="services" className="relative z-10 bg-paper py-20 md:py-28"><div className="wrap">
        <h2 className="max-w-2xl text-3xl md:text-5xl">{t.services.title}</h2>
        <p className="mt-4 max-w-lg text-mute">{t.services.subtitle}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">{t.services.items.map(([title, desc]) => <div key={title} className="border border-line bg-white p-6"><h3 className="text-lg font-medium">{title}</h3><p className="mt-2 text-sm text-mute">{desc}</p></div>)}
          <div className="flex flex-col justify-between border border-ink bg-ink p-6 text-paper"><div><h3 className="text-lg font-medium text-white">{t.services.ctaTitle}</h3><p className="mt-2 text-sm text-paper/75">{t.services.ctaBody}</p></div><a href="#contact" onClick={e => { e.preventDefault(); goTo('contact') }} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-crimson underline underline-offset-4 hover:text-white">{t.services.ctaLink}</a></div></div></div></section>
      <section id="brands" className="relative z-10 bg-white py-20 md:py-28"><div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><h2 className="max-w-2xl text-3xl md:text-5xl">{t.brands.title}</h2><p className="mt-4 max-w-lg text-mute">{t.brands.subtitle}</p></div>
          <a href="#contact" onClick={e => { e.preventDefault(); goTo('contact') }} className="btn btn-line self-start">{t.brands.enquireCta}</a></div><Work /></div></section>
      <Sectors />
      <Philosophy />
      <Process />
      <Contact />
    </>
  )
}
