'use client'

import { useEffect, useRef } from 'react'

interface RoastOutputProps {
  displayedRoast: string
  isTyping: boolean
  isDone: boolean
  onCopy: () => void
  copied: boolean
  onRoastAgain: () => void
}

export function RoastOutput({
  displayedRoast,
  isTyping,
  isDone,
  onCopy,
  copied,
  onRoastAgain,
}: RoastOutputProps) {
  const outputRef = useRef<HTMLDivElement>(null)

  // Scroll into view when roast starts
  useEffect(() => {
    if (isTyping && outputRef.current) {
      outputRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [isTyping])

  return (
    <div
      ref={outputRef}
      className="flex flex-col gap-3 rounded-md border glow-border-intense p-1"
      style={{ borderColor: 'rgba(0,255,0,0.5)', backgroundColor: '#050a05' }}
      role="region"
      aria-label="Roast output"
      aria-live="polite"
    >
      {/* Output chrome bar */}
      <div
        className="flex items-center justify-between px-3 py-2 rounded-t border-b"
        style={{ borderColor: 'rgba(0,255,0,0.15)' }}
      >
        <div className="flex items-center gap-2">
          <span
            className="text-xs uppercase tracking-widest font-semibold"
            style={{ color: '#00cc00' }}
          >
            {'>'} Roast Output
          </span>
          {isTyping && (
            <span
              className="text-xs px-2 py-0.5 rounded"
              style={{ backgroundColor: 'rgba(0,255,0,0.1)', color: '#00ff00', border: '1px solid rgba(0,255,0,0.3)' }}
            >
              ● LIVE
            </span>
          )}
          {isDone && (
            <span
              className="text-xs px-2 py-0.5 rounded"
              style={{ backgroundColor: 'rgba(0,255,0,0.1)', color: '#00aa00', border: '1px solid rgba(0,255,0,0.2)' }}
            >
              ✓ DONE
            </span>
          )}
        </div>

        {/* Severity meter */}
        <div className="hidden sm:flex items-center gap-1.5" aria-label="Roast severity: maximum">
          <span className="text-xs" style={{ color: '#004400' }}>Severity:</span>
          {[1,2,3,4,5].map(n => (
            <div
              key={n}
              className="w-4 h-2 rounded-sm"
              style={{
                backgroundColor: isDone || isTyping ? '#00ff00' : 'rgba(0,255,0,0.15)',
                boxShadow: isDone || isTyping ? '0 0 4px #00ff00' : 'none',
                transition: `background-color 0.3s ${n * 0.1}s`,
              }}
            />
          ))}
          <span className="text-xs ml-1" style={{ color: '#00cc00' }}>MAX</span>
        </div>
      </div>

      {/* Roast text area */}
      <div className="px-4 py-3 min-h-24">
        <p
          className="font-mono text-base md:text-lg leading-relaxed glow-text-sm"
          style={{ color: '#00ff00' }}
        >
          {displayedRoast}
          {isTyping && (
            <span
              className="inline-block w-2 h-5 ml-0.5 align-middle"
              style={{
                backgroundColor: '#00ff00',
                animation: 'blink 0.7s step-end infinite',
                boxShadow: '0 0 6px #00ff00',
              }}
              aria-hidden
            />
          )}
        </p>
      </div>

      {/* Action buttons */}
      {isDone && (
        <div
          className="flex flex-col sm:flex-row gap-2 px-4 pb-4"
          role="group"
          aria-label="Roast actions"
        >
          <button
            onClick={onCopy}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded border font-mono text-sm font-semibold uppercase tracking-wider transition-all duration-150"
            style={{
              borderColor: copied ? 'rgba(0,255,0,0.6)' : 'rgba(0,255,0,0.3)',
              color: copied ? '#00ff00' : '#00cc00',
              backgroundColor: copied ? 'rgba(0,255,0,0.1)' : 'transparent',
            }}
            aria-label={copied ? 'Roast copied to clipboard' : 'Copy roast to clipboard'}
          >
            {copied ? (
              <>
                <span aria-hidden>✓</span>
                <span>Copied!</span>
              </>
            ) : (
              <>
                <span aria-hidden>⎘</span>
                <span>Copy Roast</span>
              </>
            )}
          </button>

          <button
            onClick={onRoastAgain}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded border font-mono text-sm font-semibold uppercase tracking-wider transition-all duration-150"
            style={{
              borderColor: 'rgba(0,255,0,0.3)',
              color: '#00cc00',
              backgroundColor: 'transparent',
            }}
            aria-label="Get another roast"
          >
            <span role="img" aria-label="refresh">↻</span>
            <span>Roast Again</span>
          </button>
        </div>
      )}
    </div>
  )
}
