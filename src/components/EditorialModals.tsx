import { useEffect, useState } from 'react'
import { X, QrCode, MessageSquare, Mail, Clock, CheckCircle2, Copy, Check } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import { useAppState } from '../context/AppStateContext'
import { siteConfig } from '../config/siteConfig'

export function EditorialModals() {
  const { t } = useI18n()
  const { contactOpen, closeContact, waitlistOpen, closeWaitlist } = useAppState()
  const [waitlistEmail, setWaitlistEmail] = useState('')
  const [waitlistNote, setWaitlistNote] = useState('')
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false)
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const contact = siteConfig.contact

  useEffect(() => {
    if (!contactOpen && !waitlistOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeContact()
        closeWaitlist()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [contactOpen, waitlistOpen, closeContact, closeWaitlist])

  const handleCopy = (key: string, val: string) => {
    if (!val) return
    navigator.clipboard?.writeText(val)
    setCopiedField(key)
    setTimeout(() => setCopiedField(null), 1800)
  }

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!waitlistEmail.trim()) return
    setWaitlistSubmitted(true)
  }

  return (
    <>
      {/* Contact / Custom Accounts Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm"
          onClick={closeContact}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.modals.contactTitle}
            className="relative w-full max-w-lg rounded-3xl border border-ink/10 bg-ivory p-6 sm:p-8 shadow-editorial-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeContact}
              aria-label={t.modals.close}
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink hover:bg-sand"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="section-kicker">SUPPORT // CONCIERGE</span>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
              {t.modals.contactTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t.modals.contactSubtitle}
            </p>

            {/* QR Placeholder Box */}
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-dashed border-ink/20 bg-canvas/80 p-5">
              <div className="flex h-32 w-32 shrink-0 flex-col items-center justify-center rounded-2xl border border-dashed border-ink/25 bg-ivory text-subtle">
                {contact.wechatQrImageUrl ? (
                  <img
                    src={contact.wechatQrImageUrl}
                    alt="WeChat QR"
                    className="h-full w-full rounded-2xl object-cover"
                  />
                ) : (
                  <>
                    <QrCode className="h-8 w-8 text-ink/40" />
                    <span className="mt-2 font-mono text-[10px]">QR SLOT</span>
                  </>
                )}
              </div>
              <div className="w-full space-y-2.5 text-sm">
                <div className="flex items-center justify-between rounded-xl border border-ink/10 bg-ivory px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <MessageSquare className="h-4 w-4 shrink-0 text-vermilion" />
                    <div className="min-w-0">
                      <div className="text-[11px] text-subtle">{t.footer.contactSlots.wechat}</div>
                      <div className="truncate font-mono text-xs font-medium text-ink">
                        {contact.wechatId || t.common.placeholderPending}
                      </div>
                    </div>
                  </div>
                  {contact.wechatId && (
                    <button
                      type="button"
                      onClick={() => handleCopy('wechat', contact.wechatId)}
                      className="inline-flex items-center gap-1 rounded-full bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink"
                    >
                      {copiedField === 'wechat' ? <Check className="h-3 w-3 text-jade" /> : <Copy className="h-3 w-3" />}
                      {copiedField === 'wechat' ? t.common.copied : t.common.copy}
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-ink/10 bg-ivory px-3.5 py-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-subtle" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-subtle">{t.footer.contactSlots.email}</div>
                    <div className="truncate font-mono text-xs font-medium text-ink">
                      {contact.email || t.common.placeholderPending}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-ink/10 bg-ivory px-3.5 py-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-subtle" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-subtle">{t.footer.contactSlots.hours}</div>
                    <div className="truncate font-mono text-xs font-medium text-ink">
                      {contact.supportHours || t.common.placeholderPending}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-vermilion-soft/70 px-4 py-2.5 text-xs font-medium text-vermilion">
              {t.common.customAccountNote}
            </div>
          </div>
        </div>
      )}

      {/* Pro Waitlist Modal */}
      {waitlistOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm"
          onClick={closeWaitlist}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.modals.waitlistTitle}
            className="relative w-full max-w-md rounded-3xl border border-ink/10 bg-ivory p-6 sm:p-8 shadow-editorial-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeWaitlist}
              aria-label={t.modals.close}
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink hover:bg-sand"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="section-kicker">PRO EDITION // WAITLIST</span>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
              {t.modals.waitlistTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t.modals.waitlistSubtitle}
            </p>

            {waitlistSubmitted ? (
              <div className="mt-6 rounded-2xl border border-jade/25 bg-jade-soft p-5 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-jade" />
                <p className="mt-3 text-sm font-medium text-ink">{t.modals.waitlistDone}</p>
                <button
                  type="button"
                  onClick={() => {
                    setWaitlistSubmitted(false)
                    setWaitlistEmail('')
                    setWaitlistNote('')
                    closeWaitlist()
                  }}
                  className="btn-primary mt-4 w-full"
                >
                  {t.modals.close}
                </button>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="mt-6 space-y-3.5">
                <input
                  type="email"
                  required
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  placeholder={t.modals.waitlistEmailPlaceholder}
                  className="w-full rounded-2xl border border-ink/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-subtle focus:border-ink focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={waitlistNote}
                  onChange={(e) => setWaitlistNote(e.target.value)}
                  placeholder={t.modals.waitlistNotePlaceholder}
                  className="w-full rounded-2xl border border-ink/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-subtle focus:border-ink focus:outline-none"
                />
                <button type="submit" className="btn-primary w-full">
                  {t.modals.waitlistSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
