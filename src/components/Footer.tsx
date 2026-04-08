import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-brand-border bg-brand-surface mt-20">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-bold text-white mb-2">グローカル研究所</h3>
            <p className="text-sm text-brand-muted">
              診断ツールで業務改革・マーケティングを加速させる専門メディアです。
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">リンク</h3>
            <ul className="space-y-2 text-sm text-brand-muted">
              <li><Link href="/" className="hover:text-brand-accent transition-colors">ホーム</Link></li>
              <li><Link href="/blog" className="hover:text-brand-accent transition-colors">ブログ</Link></li>
              <li><Link href="/#tools" className="hover:text-brand-accent transition-colors">診断ツール</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">お問い合わせ</h3>
            <p className="text-sm text-brand-muted">
              ご質問・ご要望はメールにてお気軽にどうぞ。
            </p>
            <a
              href="mailto:info@example.com"
              className="mt-2 inline-block text-sm text-brand-accent hover:underline"
            >
              info@example.com
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-brand-muted">
          &copy; {year} グローカル研究所. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
