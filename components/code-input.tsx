'use client'

import { useRef } from 'react'

interface CodeInputProps {
  value: string
  onChange: (v: string) => void
  onRoast: () => void
  disabled: boolean
}

const PLACEHOLDER = `// Paste your code here and prepare to be destroyed...
// Example:
function doStuff(x) {
  var y = x
  var z = y
  if (z == true) {
    if (z != false) {
      return z
    }
  }
}`

export function CodeInput({ value, onChange, onRoast, disabled }: CodeInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Allow Ctrl/Cmd + Enter to trigger roast
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      onRoast()
    }
    // Allow Tab for indentation
    if (e.key === 'Tab') {
      e.preventDefault()
      const el = e.currentTarget
      const start = el.selectionStart
      const end = el.selectionEnd
      const newValue = el.value.slice(0, start) + '  ' + el.value.slice(end)
      onChange(newValue)
      // Restore cursor
      requestAnimationFrame(() => {
        el.selectionStart = start + 2
        el.selectionEnd = start + 2
      })
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Label row */}
      <div className="flex items-center justify-between">
        <label
          htmlFor="code-input"
          className="text-xs uppercase tracking-widest font-semibold glow-text-sm"
          style={{ color: '#00cc00' }}
        >
          {'>'} Your Terrible Code
        </label>
        <span className="text-xs" style={{ color: '#006600' }}>
          {value.length > 0 ? `${value.split('\n').length} lines · ${value.length} chars` : 'waiting for garbage...'}
        </span>
      </div>

      {/* Textarea */}
      <div
        className="relative rounded-md border glow-border"
        style={{ borderColor: 'rgba(0,255,0,0.3)', backgroundColor: '#050a05' }}
      >
        {/* Line-number gutter */}
        <div
          className="absolute top-0 left-0 h-full w-10 rounded-l-md flex flex-col items-end pr-2 pt-4 pb-4 overflow-hidden pointer-events-none select-none"
          style={{ borderRight: '1px solid rgba(0,255,0,0.1)', color: '#003300' }}
          aria-hidden
        >
          {Array.from({ length: Math.max(value.split('\n').length, 10) }, (_, i) => (
            <span key={i} className="text-xs leading-6">{i + 1}</span>
          ))}
        </div>

        <textarea
          ref={textareaRef}
          id="code-input"
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={PLACEHOLDER}
          spellCheck={false}
          rows={14}
          disabled={disabled}
          className="w-full resize-none bg-transparent font-mono text-sm leading-6 py-4 pr-4 pl-12 rounded-md focus:outline-none focus:ring-1 disabled:opacity-50 disabled:cursor-not-allowed placeholder:opacity-30"
          style={{
            color: '#00ff00',
            caretColor: '#00ff00',
            ringColor: 'rgba(0,255,0,0.5)',
          }}
          aria-label="Paste your code here"
        />
      </div>

      {/* Roast button */}
      <button
        onClick={onRoast}
        disabled={disabled}
        className="relative w-full py-4 rounded-md font-mono font-black text-lg md:text-xl uppercase tracking-widest transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 glow-btn select-none"
        style={{
          backgroundColor: disabled ? '#002200' : '#00ff00',
          color: disabled ? '#006600' : '#050a05',
          border: '2px solid #00ff00',
        }}
        aria-live="polite"
      >
        {disabled ? (
          <span className="flex items-center justify-center gap-3">
            <LoadingDots />
            <span>Analyzing your crimes against programming...</span>
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <span role="img" aria-label="fire">🔥</span>
            <span>Roast It!</span>
            <span className="hidden sm:inline text-xs font-normal opacity-60 ml-1">(or Ctrl+Enter)</span>
          </span>
        )}
      </button>
    </div>
  )
}

function LoadingDots() {
  return (
    <span className="flex gap-1" aria-hidden>
      {[0, 1, 2].map(i => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full"
          style={{
            backgroundColor: '#00ff00',
            animation: `bounce 0.8s ${i * 0.15}s ease-in-out infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </span>
  )
}
