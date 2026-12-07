import '@fontsource-variable/roboto/wght.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import { useState } from 'react';
import SectionTitle from '../fx/SectionTitle';
import DraggableDaisy from '../fx/DraggableDaisy';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { useThemeColors } from '../../hooks/useThemeColors';
import { useLanguage } from '../../contexts/LanguageContext';
import { corekind } from '../../data/corekind';
import type { OfferKind } from '../../data/corekind';
import { icons3d } from '../../assets/icons3d';

const offerIcon: Record<OfferKind, string> = {
  invest: icons3d.bulb,
  partner: icons3d.heart,
  public: icons3d.daisy,
};

/** Featured venture: CoreKind, the sociotech company Indah co-founded, with its products and ways to join in. */
const CoreKind = () => {
  const { isDarkMode } = useDarkMode();
  const themeColors = useThemeColors();
  const { t } = useLanguage();
  const ck = corekind;
  const [active, setActive] = useState<number | null>(null);
  const current = active !== null ? ck.products[active] : null;

  return (
    <section
      id="corekind"
      className={`ck-section py-20 relative ${isDarkMode ? 'ck-dark' : ''}`}
      style={{ background: themeColors.background.sections?.projects || themeColors.background.gradient }}
    >
      <DraggableDaisy style={{ top: '5%', right: '8%' }} size={28} rotate={14} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionTitle subtitle={t(ck.sectionSubtitle)}>{t(ck.sectionTitle)}</SectionTitle>

        <div className="ck-sky" data-reveal="up">
          <span className="ck-cloud ck-cloud-1" aria-hidden="true" />
          <span className="ck-cloud ck-cloud-2" aria-hidden="true" />
          <span className="ck-cloud ck-cloud-3" aria-hidden="true" />

          {/* Hero: who CoreKind is and my role */}
          <div className="ck-hero">
            <div className="ck-hero-text">
              <span className="ck-eyebrow">
                <img src={ck.logo} alt="" width={18} height={18} />
                {t(ck.eyebrow)}
              </span>
              <h3 className="ck-name">CoreKind</h3>
              <p className="ck-tagline">{t(ck.tagline)}</p>
              <span className="ck-role">
                <span aria-hidden="true">✦</span> {t(ck.role)}
              </span>
              <p className="ck-intro">{t(ck.intro)}</p>
              <div className="ck-stats">
                {ck.stats.map((s) => (
                  <div key={s.value + s.label.en} className="ck-stat">
                    <strong>{s.value}</strong>
                    <span>{t(s.label)}</span>
                  </div>
                ))}
              </div>
              <a className="ck-btn ck-btn-primary" href={ck.url} target="_blank" rel="noopener noreferrer">
                {t(ck.visit)} <ArrowUpRight size={18} />
              </a>
            </div>

            {/* Logo with the six projects orbiting around it: hover or tap a logo to read about it */}
            <div className="ck-explore">
              <div className="ck-orbit-wrap">
                <div className="ck-orbit-ring" aria-hidden="true" />
                <div className="ck-orbit">
                  {ck.products.map((p, i) => (
                    <span key={p.name} className="ck-chip" style={{ ['--a' as string]: `${i * 60}deg` }}>
                      <button
                        type="button"
                        className={`ck-chip-btn ${active === i ? 'is-active' : ''}`}
                        onMouseEnter={() => setActive(i)}
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(i)}
                        aria-label={p.name}
                        aria-pressed={active === i}
                      >
                        <img src={p.logo} alt="" className={p.wide ? 'is-wide' : ''} />
                      </button>
                    </span>
                  ))}
                </div>
                <img src={ck.logo} alt="CoreKind" className="ck-core" />
              </div>

              <div className="ck-info" aria-live="polite">
                {current ? (
                  <div key={current.name} className="ck-info-card">
                    <span className="ck-product-top">
                      <span className="ck-product-name">{current.name}</span>
                      <span className={`ck-status ck-status-${current.status}`}>
                        <span className="ck-dot" />
                        {t(ck.statusLabel[current.status])}
                      </span>
                    </span>
                    <span className="ck-product-desc">{t(current.desc)}</span>
                    {current.url && (
                      <a className="ck-product-link" href={current.url} target="_blank" rel="noopener noreferrer">
                        {current.url.replace(/^https?:\/\//, '').replace(/\/$/, '')} <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="ck-info-hint">{t(ck.exploreHint)}</p>
                )}
              </div>
            </div>
          </div>

          {/* Offers: ways to get involved */}
          <div className="ck-block">
            <div className="ck-block-head">
              <h4>{t(ck.offersTitle)}</h4>
              <p>{t(ck.offersNote)}</p>
            </div>
            <div className="ck-offers">
              {ck.offers.map((o, i) => (
                <div key={o.kind} className={`ck-offer ck-offer-${o.kind}`} data-reveal="up" style={{ ['--i' as string]: i }}>
                  <img src={offerIcon[o.kind]} alt="" className="ck-offer-icon" loading="lazy" />
                  <h5>{t(o.title)}</h5>
                  <p>{t(o.desc)}</p>
                  <a className="ck-btn ck-btn-offer" href={o.href} target="_blank" rel="noopener noreferrer">
                    {t(o.cta)} <ArrowUpRight size={16} />
                  </a>
                </div>
              ))}
            </div>
            <p className="ck-email">
              <Mail size={16} /> {t(ck.emailNote)}{' '}
              <a href={`mailto:${ck.email}`}>{ck.email}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreKind;
