'use client'

const STATS = [
  { label: 'Roasts Delivered', value: '∞' },
  { label: 'Egos Destroyed', value: '10,482' },
  { label: 'Tears Shed', value: '∞' },
  { label: 'Code Improved', value: '0' },
]

export function StatsBar() {
  return (
    <footer className="w-full max-w-3xl">
      {/* Divider */}
      <div
        className="h-px w-full mb-6"
        style={{ background: 'linear-gradient(to right, transparent, rgba(0,255,0,0.3), transparent)' }}
        aria-hidden
      />

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" role="list" aria-label="Roast statistics">
        {STATS.map(({ label, value }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1 p-3 rounded border"
            style={{ borderColor: 'rgba(0,255,0,0.15)', backgroundColor: '#0a120a' }}
            role="listitem"
          >
            <span
              className="text-xl font-black font-mono glow-text-sm"
              style={{ color: '#00ff00' }}
              aria-label={`${value} ${label}`}
            >
              {value}
            </span>
            <span className="text-xs uppercase tracking-wider text-center" style={{ color: '#004d00' }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <p className="text-center text-xs mt-6 tracking-wider" style={{ color: '#003300' }}>
        No AIs were harmed in the making of these roasts. Your feelings, however, are fair game.
      </p>
    </footer>
  )
}
