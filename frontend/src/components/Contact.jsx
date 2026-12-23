import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, useReducedMotion } from 'framer-motion'
import axios from 'axios'
import { MessageCircle } from 'lucide-react'
import { contact } from '../content'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

const F = ({ label, err, errText, children }) => (
  <label className="block text-sm">
    <span className="mb-1.5 block font-semibold text-light">{label}</span>
    {children}
    {err && (
      <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
        <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-crimson" />
        {errText}
      </span>
    )}
  </label>
)
const inp = 'w-full border border-white/30 bg-ink px-3 py-2.5 text-sm text-white placeholder:text-light/50 outline-none transition-colors focus:border-crimson'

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
    <section id="contact" className="relative z-10 bg-white py-24 text-ink md:py-32">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
            <span aria-hidden="true" className="red-bar mb-3 block" />
            <p className={`text-xs font-semibold text-crimson ${isAr ? '' : 'uppercase tracking-[0.2em]'}`}>{c.eyebrow}</p>
          </motion.div>
          <motion.h2 {...fadeInUp(0.08, prefersReducedMotion)} className="text-4xl text-ink md:text-5xl">{c.title}</motion.h2>
          <motion.p {...fadeInUp(0.14, prefersReducedMotion)} className="mt-4 max-w-sm text-mute">{c.subtitle}</motion.p>
          <motion.dl {...fadeInUp(0.2, prefersReducedMotion)} className="mt-8 space-y-4">
            {[[c.labels.phone, contact.phone, true], [c.labels.email, contact.email, true], [c.labels.hours, c.hours, false], [c.labels.office, c.office, false]].map(([k, v, ltr]) => (
              <div key={k}><dt className="text-xs font-semibold text-mute">{k}</dt><dd className="mt-0.5 text-ink">{ltr ? <span dir="ltr" className="inline-block">{v}</span> : v}</dd></div>
            ))}
          </motion.dl>
          <motion.div {...fadeInUp(0.26, prefersReducedMotion)} className="mt-8 flex flex-wrap gap-3">
            <a href={contact.wa} className="btn btn-crimson"><MessageCircle size={16} />{c.whatsappCta}</a>
            <a href={'mailto:' + contact.email} className="btn btn-line">{c.emailCta}</a>
          </motion.div>
        </div>
        <motion.form {...fadeInUp(0.15, prefersReducedMotion)} onSubmit={handleSubmit(submit)} noValidate className="bg-ink p-6 text-white md:p-8">
          <div className="mb-6 flex flex-wrap gap-2" role="tablist">
            {c.tabs.map(([k, l]) => (
              <button
                type="button"
                key={k}
                role="tab"
                aria-selected={who === k}
                onClick={() => setWho(k)}
                style={who === k ? { backgroundColor: '#FFFFFF', color: '#000000', borderColor: '#FFFFFF' } : undefined}
                className={`btn !py-2 ${who === k ? '' : 'btn-line-light'}`}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <F label={c.fields.name} err={errors.name} errText={c.fields.required}><input className={inp} {...register('name', { required: true })} /></F>
            <F label={c.fields.company} err={errors.company} errText={c.fields.required}><input className={inp} {...register('company', { required: true })} /></F>
            <F label={c.fields.email} err={errors.email} errText={c.fields.required}><input type="email" dir="ltr" className={inp} {...register('email', { required: true })} /></F>
            <F label={c.fields.phone}><input dir="ltr" className={inp} {...register('phone')} /></F>
            <F label={c.fields.country}><input className={inp} {...register('country')} /></F>
            <F label={c.fields.enquiryType}>
              <select className={inp} {...register('enquiryType')}>
                <option value="" className="bg-ink text-white">{c.fields.selectPlaceholder}</option>
                {(who === 'brand' ? c.brandOptions : c.projectOptions).map(o => <option key={o} className="bg-ink text-white">{o}</option>)}
              </select>
            </F>
          </div>
          <div className="mt-5"><F label={c.fields.message} err={errors.message} errText={c.fields.required}><textarea rows={5} className={inp} {...register('message', { required: true })} /></F></div>
          <button disabled={isSubmitting} className="btn btn-crimson mt-6">{isSubmitting ? c.submitting : c.submit}</button>
          {status === 'sent' && <p role="status" className="mt-4 text-sm font-semibold text-white">{c.sent}</p>}
          {status === 'error' && (
            <p role="alert" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
              <span aria-hidden="true" className="inline-block h-2 w-2 bg-crimson" />
              {c.error}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
