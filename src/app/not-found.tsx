import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="mb-2 text-6xl font-extrabold text-brand-accent">404</p>
      <h1 className="mb-4 text-2xl font-bold text-white">ページが見つかりません</h1>
      <p className="mb-8 text-brand-muted">お探しのページは存在しないか、移動した可能性があります。</p>
      <Link
        href="/"
        className="rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-white hover:bg-brand-accent-hover transition-colors"
      >
        ホームに戻る
      </Link>
    </div>
  )
}
