import type { Translations } from '@/types'

interface Props { t: Translations }

export function Footer({ t }: Props) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="mono-chip">VM</span>
          Vignesh Mallya
        </div>
        <p className="footer-tag">{t.footer.tagline}</p>
        <p className="footer-rights">© {new Date().getFullYear()} Vignesh Mallya. {t.footer.rights}</p>
      </div>
    </footer>
  )
}
