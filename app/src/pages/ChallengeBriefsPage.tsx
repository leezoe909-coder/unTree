import { motion } from 'motion/react'
import { AlertTriangle, CalendarRange, Database, ExternalLink, FileText, MapPinned, Ruler, ShieldAlert } from 'lucide-react'
import { asset } from '../lib/asset'
import { usePrefs } from '../lib/prefs'
import { CHALLENGE_BRIEFS, challengeText } from '../data/challengeBriefs'

export function ChallengeBriefsPage() {
  const { prefs, t } = usePrefs()
  const lang = prefs.lang

  return (
    <div className="page-shell" data-testid="challenge-briefs-page">
      <div className="page-container">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <span className="badge-neutral">{t('challenges.badge')}</span>
          <h1 className="serif-h2" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)', marginTop: 8 }}>
            {t('challenges.title')}
          </h1>
          <p style={{ maxWidth: 860, color: 'var(--text-secondary)', lineHeight: 1.65, marginTop: 10 }}>
            {t('challenges.intro')}
          </p>
        </motion.div>

        <div
          className="card-block"
          style={{ fontSize: '0.84rem', lineHeight: 1.6, color: 'var(--text-secondary)', borderColor: 'rgba(251, 191, 36, 0.35)' }}
        >
          <AlertTriangle size={15} style={{ verticalAlign: 'middle', marginRight: 7, color: '#fbbf24' }} />
          <strong style={{ color: '#fde68a' }}>{t('challenges.noticeTitle')}:</strong> {t('challenges.notice')}
        </div>

        <section style={{ display: 'grid', gap: 16 }}>
          {CHALLENGE_BRIEFS.map((brief) => (
            <motion.article
              key={brief.id}
              className="glass-surface"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: brief.number * 0.04 }}
              style={{ padding: 22 }}
            >
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div
                  aria-hidden="true"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    display: 'grid',
                    placeItems: 'center',
                    flex: '0 0 auto',
                    background: 'rgba(110, 231, 183, 0.1)',
                    border: '1px solid rgba(110, 231, 183, 0.25)',
                    color: '#6ee7b7',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                  }}
                >
                  0{brief.number}
                </div>
                <div style={{ flex: '1 1 420px', minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                    {brief.tags.map((tag) => (
                      <span key={tag} className="badge-neutral" style={{ fontSize: '0.68rem' }}>{tag}</span>
                    ))}
                  </div>
                  <h2 className="serif-h3" style={{ margin: 0, fontSize: 'clamp(1.05rem, 2vw, 1.35rem)' }}>
                    {challengeText(brief, 'title', lang)}
                  </h2>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 5 }}>
                    {t('challenges.expert')}: {brief.expert}
                  </div>
                </div>
                <a
                  className="btn-secondary"
                  href={asset(brief.document)}
                  target="_blank"
                  rel="noreferrer"
                  style={{ flex: '0 0 auto' }}
                >
                  <FileText size={14} /> {t('challenges.open')} <ExternalLink size={12} />
                </a>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: '14px 0' }}>
                {challengeText(brief, 'summary', lang)}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 10, marginBottom: 14 }}>
                <div className="card-block" style={{ padding: 12 }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center', color: '#7dd3fc', fontSize: '0.72rem', marginBottom: 4 }}>
                    <MapPinned size={13} /> {t('challenges.pilot')}
                  </div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>{challengeText(brief, 'pilotArea', lang)}</div>
                </div>
                <div className="card-block" style={{ padding: 12 }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center', color: '#7dd3fc', fontSize: '0.72rem', marginBottom: 4 }}>
                    <CalendarRange size={13} /> {t('challenges.period')}
                  </div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>{challengeText(brief, 'event', lang)} · {brief.period}</div>
                </div>
                <div className="card-block" style={{ padding: 12 }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center', color: '#7dd3fc', fontSize: '0.72rem', marginBottom: 4 }}>
                    <Ruler size={13} /> {t('challenges.crs')}
                  </div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>{brief.crs}</div>
                </div>
                <div className="card-block" style={{ padding: 12 }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center', color: '#7dd3fc', fontSize: '0.72rem', marginBottom: 4 }}>
                    <Database size={13} /> {t('challenges.dataPack')}
                  </div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>{brief.dataPack}</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 14 }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
                    {t('challenges.metrics')}
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    {(lang === 'ru' ? brief.metricsRu : brief.metrics).map((metric) => <li key={metric}>{metric}</li>)}
                  </ul>
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
                    {t('challenges.datasets')}
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {brief.datasets.map((dataset) => (
                      <span key={dataset} className="badge-neutral" style={{ fontSize: '0.7rem' }}>{dataset}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 14,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'rgba(251, 191, 36, 0.06)',
                  border: '1px solid rgba(251, 191, 36, 0.22)',
                  fontSize: '0.78rem',
                  lineHeight: 1.55,
                  color: '#fde68a',
                }}
              >
                <ShieldAlert size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                {challengeText(brief, 'caveat', lang)}
              </div>
            </motion.article>
          ))}
        </section>
      </div>
    </div>
  )
}
