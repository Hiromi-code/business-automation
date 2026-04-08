'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-brand-bg/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-white hover:text-brand-accent transition-colors">
          グローカル研究所
        </Link>

        {/* Desktop nav */}
        <nav className="hidden gap-8 md:flex">
          <Link href="/" className="text-brand-text hover:text-brand-accent transition-colors text-sm font-medium">
            ホーム
          </Link>
          <Link href="/blog" className="text-brand-text hover:text-brand-accent transition-colors text-sm font-medium">
            ブログ
          </Link>
          <Link
            href="/#tools"
            className="rounded-full bg-brand-accent px-5 py-2 text-sm font-semibold text-white hover:bg-brand-accent-hover transition-colors"
          >
            ツールを購入
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニューを開く"
        >
          <span className={`block h-0.5 w-6 bg-white transition-all ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-brand-border bg-brand-surface px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <Link href="/" className="text-brand-text hover:text-brand-accent transition-colors" onClick={() => setMenuOpen(false)}>
              ホーム
            </Link>
            <Link href="/blog" className="text-brand-text hover:text-brand-accent transition-colors" onClick={() => setMenuOpen(false)}>
              ブログ
            </Link>
            <Link
              href="/#tools"
              className="inline-block rounded-full bg-brand-accent px-5 py-2 text-center text-sm font-semibold text-white hover:bg-brand-accent-hover"
              onClick={() => setMenuOpen(false)}
            >
              ツールを購入
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
