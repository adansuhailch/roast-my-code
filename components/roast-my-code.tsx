'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { TerminalHeader } from './terminal-header'
import { CodeInput } from './code-input'
import { RoastOutput } from './roast-output'
import { StatsBar } from './stats-bar'

const ROASTS = [
  "This code looks like it was written by a caffeinated raccoon at 3 AM. I've seen better structure in a bowl of spaghetti.",
  "Congratulations! You've managed to reinvent the wheel — but it's square, on fire, and rolling uphill.",
  "I've reviewed grocery receipts with better formatting than this. At least the receipt has consistent indentation.",
  "Your variable names are so cryptic, I need a decoder ring and a ouija board to understand what 'x2' is supposed to do.",
  "This function does so many things it should come with a terms of service agreement and a privacy policy.",
  "The nesting depth of these if-statements could rival the Mariana Trench. I'm getting the bends just reading it.",
  "I see you've discovered copy-paste. Unfortunately, you also copied the bugs — all of them, three times.",
  "Your code is commented so poorly that future you is going to hire a detective just to figure out what present you was thinking.",
  "This looks like you let GitHub Copilot write it, then fired GitHub Copilot for doing too good a job and rewrote it yourself.",
  "There are 47 lines of dead code here. It's like a code graveyard, and you forgot to bury the bodies properly.",
  "I'm not saying your algorithm is inefficient, but I brewed a coffee, made breakfast, and read a novel while waiting for it to sort 10 items.",
  "Using global variables for everything? Bold strategy. Let's see how that works out when you're debugging at midnight.",
  "This try-catch block catches everything and does nothing — the digital equivalent of duct tape over a check engine light.",
  "Your CSS specificity is so high, I need admin privileges just to override a border-radius.",
  "The commit message says 'minor fix' but the diff shows 847 changed lines. We need to talk about your definition of minor.",
]

export type RoastState = 'idle' | 'roasting' | 'done'

export default function RoastMyCode() {
  const [code, setCode] = useState('')
  const [roast, setRoast] = useState('')
  const [displayedRoast, setDisplayedRoast] = useState('')
  const [state, setState] = useState<RoastState>('idle')
  const [copied, setCopied] = useState(false)
  const [roastCount, setRoastCount] = useState(0)
  const typewriterRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTypewriter = useCallback(() => {
    if (typewriterRef.current) {
      clearTimeout(typewriterRef.current)
      typewriterRef.current = null
    }
  }, [])

  const startTypewriter = useCallback((text: string) => {
    clearTypewriter()
    setDisplayedRoast('')
    let i = 0

    const tick = () => {
      if (i <= text.length) {
        setDisplayedRoast(text.slice(0, i))
        i++
        const delay = i === 1 ? 80 : Math.random() * 20 + 15
        typewriterRef.current = setTimeout(tick, delay)
      } else {
        setState('done')
      }
    }
    tick()
  }, [clearTypewriter])

  const handleRoast = useCallback(() => {
    if (state === 'roasting') return
    clearTypewriter()

    const pick = ROASTS[Math.floor(Math.random() * ROASTS.length)]
    setRoast(pick)
    setRoastCount(c => c + 1)
    setState('roasting')
    setDisplayedRoast('')

    // Small delay for dramatic effect
    setTimeout(() => startTypewriter(pick), 600)
  }, [state, clearTypewriter, startTypewriter])

  const handleCopy = useCallback(async () => {
    if (!roast) return
    await navigator.clipboard.writeText(roast)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [roast])

  // Cleanup on unmount
  useEffect(() => () => clearTypewriter(), [clearTypewriter])

  const isTyping = state === 'roasting'
  const isDone = state === 'done'

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-10 md:py-16 gap-8">
      {/* ── Header ── */}
      <TerminalHeader roastCount={roastCount} />

      {/* ── Main card ── */}
      <section className="w-full max-w-3xl flex flex-col gap-6">
        {/* Code input */}
        <CodeInput
          value={code}
          onChange={setCode}
          onRoast={handleRoast}
          disabled={isTyping}
        />

        {/* Roast output */}
        {(isTyping || isDone || displayedRoast) && (
          <RoastOutput
            displayedRoast={displayedRoast}
            isTyping={isTyping}
            isDone={isDone}
            onCopy={handleCopy}
            copied={copied}
            onRoastAgain={handleRoast}
          />
        )}
      </section>

      {/* ── Stats bar ── */}
      <StatsBar />
    </main>
  )
}
