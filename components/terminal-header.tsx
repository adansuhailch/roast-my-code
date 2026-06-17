'use client'

import { useEffect, useState } from 'react'

const TAGLINES = [
  '> Initializing brutal code analysis...',
  '> Loading sarcasm engine v9.0...',
  '> Calibrating cringe detector...',
  '> Ready to destroy your ego...',
]

interface TerminalHeaderProps {
  roastCount: number
}

export function TerminalHeader({ roastCount }: TerminalHeaderProps) {
  const [tagline, setTagline] = useState(TAGLINES[0])
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    setTagline(TAGLINES[tick % TAGLINES.length])
  }, [tick])

  return (
    <header className="w-full max-w-3xl flex flex-col items-center gap-4 text-center crt-flicker">
      {/* window chrome */}
      <div className="w-full bg-card border border-border rounded-t-md px-4 py-2 flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-red-600 opacity-80" aria-hidden />
        <span className="w-3 h-3 rounded-full bg-yellow-500 opacity-80" aria-hidden />
        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#00ff00', opacity: 0.9 }} aria-hidden />
        <span className="ml-3 text-xs text-muted-foreground tracking-widest">
          roast-my-code — bash
        </span>
        {roastCount > 0 && (
          <span
            className="ml-auto text-xs px-2 py-0.5 rounded border border-border"
            style={{ color: '#00ff00', borderColor: 'rgba(0,255,0,0.3)' }}
            aria-label={`${roastCount} roasts delivered`}
          >
            {roastCount} roast{roastCount !== 1 ? 's' : ''} delivered
          </span>
        )}
      </div>

      {/* skull + title */}
      <div className="flex flex-col items-center gap-2 pt-2">
        <span className="text-5xl md:text-6xl select-none" role="img" aria-label="fire">
          🔥
        </span>

        <h1
          className="text-4xl md:text-6xl font-mono font-black tracking-tight leading-none glow-text"
          style={{ color: '#00ff00' }}
        >
          ROAST MY CODE
        </h1>

        <p
          className="text-sm md:text-base tracking-widest uppercase glow-text-sm"
          style={{ color: '#00cc00' }}
        >
          Brutal · Sarcastic · Merciless
        </p>
      </div>

      {/* animated tagline */}
      <div
        className="w-full max-w-lg bg-card border border-border rounded px-4 py-2 text-xs md:text-sm text-left"
        style={{ color: '#00ff00' }}
        aria-live="polite"
      >
        <span className="opacity-60 mr-2">$</span>
        <span key={tagline} className="terminal-cursor">{tagline}</span>
      </div>
    </header>
  )
}
