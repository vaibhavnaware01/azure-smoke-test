import { useEffect, useState } from 'react'

export function App() {
  const [loadedAt] = useState(() => new Date().toISOString())

  useEffect(() => {
    document.title = 'ITC connectivity test — OK'
  }, [])

  return (
    <main
      style={{
        maxWidth: 560,
        margin: '0 auto',
        padding: '3rem 1.5rem',
      }}
    >
      <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Connectivity test</h1>
      <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
        If you see this page, HTTPS and JavaScript work from this network. Deployed as a static
        React app (Vite build).
      </p>
      <dl
        style={{
          display: 'grid',
          gap: '0.75rem',
          background: '#1e293b',
          padding: '1.25rem',
          borderRadius: 12,
          border: '1px solid #334155',
        }}
      >
        <div>
          <dt style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>
            Loaded at (UTC)
          </dt>
          <dd style={{ margin: 0, fontFamily: 'ui-monospace, monospace' }}>{loadedAt}</dd>
        </div>
        <div>
          <dt style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>
            Hostname
          </dt>
          <dd style={{ margin: 0, fontFamily: 'ui-monospace, monospace' }}>
            {typeof window !== 'undefined' ? window.location.hostname : '—'}
          </dd>
        </div>
      </dl>
      <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: '#64748b' }}>
        Next: replace this with the full dashboard after access is confirmed.
      </p>
    </main>
  )
}
