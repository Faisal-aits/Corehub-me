import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, useReducedMotion } from 'framer-motion'
import axios from 'axios'
import { MessageCircle } from 'lucide-react'
import { contact } from '../content'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

const F = ({ label, err, errText, children }) => <label className="block text-sm"><span className="mb-1.5 block text-mute">{label}</span>{children}{err && <span className="mt-1 block text-xs text-crimson">{errText}</span>}</label>
const inp = 'w-full border border-line bg-white px-3 py-2.5 text-sm outline-none transition-colors focus:border-gold'
export default function Contact() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const c = t.contactSection
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()
  const [who, setWho] = useState('brand'), [status, setStatus] = useState('')
  const submit = async d => {
    try {
      const apiUrl = `${import.meta.env.VITE_API_URL || ''}/api/contact`
      await axios.post(apiUrl, { ...d, audience: who === 'brand' ? 'Brand / manufacturer' : 'Sourcing for a project' })
      setStatus('sent')
      reset()
    } catch (err) {
      console.error('Contact form error:', err?.response?.data || err?.message || err)
      setStatus('error')
    }
  }
  return (
    <section id="contact" className="relative z-10 py-20 text-ivory md:py-28">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <motion.p {...fadeInUp(0, prefersReducedMotion)} className={`mb-3 text-xs font-semibold text-gold ${isAr ? '' : 'uppercase tracking-[0.2em]'}`}>{c.eyebrow}</motion.p>
          <motion.h2 {...fadeInUp(0.08, prefersReducedMotion)} className="text-4xl text-ivory md:text-5xl">{c.title}</motion.h2>
          <motion.p {...fadeInUp(0.14, prefersReducedMotion)} className="mt-4 max-w-sm text-paper">{c.subtitle}</motion.p>
          <motion.dl {...fadeInUp(0.2, prefersReducedMotion)} className="mt-8 space-y-4">
            {[[c.labels.phone, contact.phone, true], [c.labels.email, contact.email, true], [c.labels.hours, c.hours, false], [c.labels.office, c.office, false]].map(([k, v, ltr]) => (
              <div key={k}><dt className="text-xs text-paper">{k}</dt><dd className="font-display font-medium text-ivory">{ltr ? <span dir="ltr" className="inline-block">{v}</span> : v}</dd></div>
            ))}
          </motion.dl>
          <motion.div {...fadeInUp(0.26, prefersReducedMotion)} className="mt-6 flex gap-3">
            <a href={contact.wa} className="btn btn-crimson"><MessageCircle size={16} className="text-gold" />{c.whatsappCta}</a>
            <a href={'mailto:' + contact.email} className="btn border-gold/50 text-ivory hover:border-gold hover:bg-gold hover:text-ink">{c.emailCta}</a>
          </motion.div>
        </div>
        <motion.form {...fadeInUp(0.15, prefersReducedMotion)} onSubmit={handleSubmit(submit)} noValidate className="border border-gold/40 bg-white p-6 text-ink md:p-8">
          <div className="mb-6 flex flex-wrap gap-2" role="tablist">{c.tabs.map(([k, l]) => <button type="button" key={k} role="tab" aria-selected={who === k} onClick={() => setWho(k)} className={`btn !py-2 ${who === k ? 'btn-dark' : 'btn-line'}`}>{l}</button>)}</div>
          <div className="grid gap-5 sm:grid-cols-2">
            <F label={c.fields.name} err={errors.name} errText={c.fields.required}><input className={inp} {...register('name', { required: true })} /></F>
            <F label={c.fields.company} err={errors.company} errText={c.fields.required}><input className={inp} {...register('company', { required: true })} /></F>
            <F label={c.fields.email} err={errors.email} errText={c.fields.required}><input type="email" dir="ltr" className={inp} {...register('email', { required: true })} /></F>
            <F label={c.fields.phone}><input dir="ltr" className={inp} {...register('phone')} /></F>
            <F label={c.fields.country}><input className={inp} {...register('country')} /></F>
            <F label={c.fields.enquiryType}><select className={inp} {...register('enquiryType')}><option value="">{c.fields.selectPlaceholder}</option>{(who === 'brand' ? c.brandOptions : c.projectOptions).map(o => <option key={o}>{o}</option>)}</select></F></div>
          <div className="mt-5"><F label={c.fields.message} err={errors.message} errText={c.fields.required}><textarea rows={5} className={inp} {...register('message', { required: true })} /></F></div>
          <button disabled={isSubmitting} className="btn btn-crimson mt-6">{isSubmitting ? c.submitting : c.submit}</button>
          {status === 'sent' && <p role="status" className="mt-4 text-sm">{c.sent}</p>}
          {status === 'error' && <p role="alert" className="mt-4 text-sm text-crimson">{c.error}</p>}
        </motion.form>
      </div>
    </section>
  )
}
