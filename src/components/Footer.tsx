import { Link } from 'react-router-dom'
import { QrCode, Mail, Clock, MessageSquare } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { useI18n } from '../i18n/LanguageContext'
import { useAppState } from '../context/AppStateContext'
import { siteConfig } from '../config/siteConfig'
import type { Locale } from '../i18n/types'

export function Footer() {
  const { locale, setLocale, t } = useI18n()
  const { openContact } = useAppState()

  const contact = siteConfig.contact

  return (
    <footer className="border-t border-ink/[0.08] bg-ivory/80">
      <div className="mx-auto max-w-[1240px] px-5 pb-12 pt-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark size={30} />
              <div className="flex flex-col leading-none">
                <span className="font-display text-base font-bold tracking-tight text-ink">
                  {siteConfig.brandName}
                </span>
                <span className="mt-0.5 font-mono text-[9px] tracking-[0.2em] text-subtle">
                  {t.common.brandSub}
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {t.footer.blurb}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-canvas px-3 py-1.5 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
              <span>{t.common.customAccountNote}</span>
            </div>
          </div>

          {/* Product */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
              {t.footer.colProduct}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link to="/" className="hover:text-ink transition-colors">
                  {t.footer.links.overview}
                </Link>
              </li>
              <li>
                <Link to="/residential-ip" className="hover:text-vermilion transition-colors font-medium text-ink">
                  {t.footer.links.residentialIp}
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-ink transition-colors">
                  {t.footer.links.pricing}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-ink transition-colors">
                  {t.footer.links.about}
                </Link>
              </li>
            </ul>
          </div>

          {/* Use cases */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
              {t.footer.colUseCases}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {t.useCases.map((uc) => (
                <li key={uc.slug}>
                  <Link
                    to={`/use-cases/${uc.slug}`}
                    className="hover:text-ink transition-colors"
                  >
                    {uc.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
              {t.footer.colSupport}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link to="/faq" className="hover:text-ink transition-colors">
                  {t.footer.links.faq}
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-ink transition-colors">
                  {t.footer.links.help}
                </Link>
              </li>
              <li>
                <Link to="/help#download" className="hover:text-ink transition-colors">
                  {t.footer.links.downloadClient}
                </Link>
              </li>
              <li>
                <Link to="/status" className="hover:text-ink transition-colors">
                  {t.footer.links.status}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-ink transition-colors">
                  {t.footer.links.privacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-ink transition-colors">
                  {t.footer.links.terms}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact (Reserved Blank-Ready Slots) */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
              {t.footer.colContact}
            </h3>
            <div className="mt-4 space-y-2.5 text-xs text-muted">
              <button
                type="button"
                onClick={openContact}
                className="flex w-full items-center gap-2 rounded-xl border border-dashed border-ink/20 bg-canvas/70 px-3 py-2 text-left transition-colors hover:border-ink/40 hover:bg-canvas"
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0 text-vermilion" />
                <div className="min-w-0">
                  <div className="text-[10px] text-subtle">{t.footer.contactSlots.wechat}</div>
                  <div className="truncate font-mono text-[11px] text-ink">
                    {contact.wechatId || t.common.placeholderPending}
                  </div>
                </div>
              </button>

              <div className="flex items-center gap-2 rounded-xl border border-dashed border-ink/15 bg-canvas/50 px-3 py-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-subtle" />
                <div className="min-w-0">
                  <div className="text-[10px] text-subtle">{t.footer.contactSlots.email}</div>
                  <div className="truncate font-mono text-[11px] text-ink">
                    {contact.email || t.common.placeholderPending}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-dashed border-ink/15 bg-canvas/50 px-3 py-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-subtle" />
                <div className="min-w-0">
                  <div className="text-[10px] text-subtle">{t.footer.contactSlots.hours}</div>
                  <div className="truncate font-mono text-[11px] text-ink">
                    {contact.supportHours || t.common.placeholderPending}
                  </div>
                </div>
              </div>

              {contact.wechatQrImageUrl ? (
                <img
                  src={contact.wechatQrImageUrl}
                  alt="WeChat QR"
                  className="h-24 w-24 rounded-xl border border-ink/10 object-cover"
                />
              ) : (
                <button
                  type="button"
                  onClick={openContact}
                  className="flex w-full items-center gap-2.5 rounded-xl border border-dashed border-ink/20 bg-canvas/40 px-3 py-2.5 text-left hover:border-ink/35"
                >
                  <QrCode className="h-5 w-5 shrink-0 text-subtle" />
                  <div className="text-[11px] leading-tight text-subtle">
                    {t.footer.contactSlots.qrPlaceholder}
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="mt-12 flex flex-col gap-5 border-t border-ink/[0.08] pt-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="font-mono text-xs text-subtle">
              © {siteConfig.copyrightYear} {siteConfig.brandName} · Tokyo Residential Bare-Metal
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="footer-lang" className="sr-only">
                Language
              </label>
              <select
                id="footer-lang"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="rounded-full border border-ink/15 bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink focus:border-ink focus:outline-none"
              >
                <option value="zh">简体中文</option>
                <option value="en">English</option>
                <option value="ja">日本語</option>
              </select>
            </div>
          </div>

          <p className="text-[11.5px] leading-relaxed text-subtle">
            {t.footer.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  )
}
