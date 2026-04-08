import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllBlogPosts } from '@/lib/mdx'
import BlogCard from '@/components/BlogCard'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({})

const tools = [
  {
    id: 'marketing-diagnosis',
    title: 'マーケティング診断ツール',
    description:
      '30の質問に答えるだけで、あなたのビジネスのマーケティング強度を可視化。改善すべき領域と優先順位が一目でわかります。',
    price: '¥3,980',
    badge: '人気No.1',
    gumroadUrl: 'https://gumroad.com/l/your-product-id-1',
    features: ['30問の精密診断', 'PDF診断レポート付き', '改善アクションプラン'],
  },
  {
    id: 'business-reform',
    title: '業務改革診断ツール',
    description:
      '現在の業務フローのムダ・ムラ・ムリを診断。自動化できるプロセスを特定し、生産性を最大化するロードマップを生成します。',
    price: '¥4,980',
    badge: '新登場',
    gumroadUrl: 'https://gumroad.com/l/your-product-id-2',
    features: ['業務プロセス分析', '自動化可能率スコア', '導入コスト試算付き'],
  },
  {
    id: 'sns-strategy',
    title: 'SNS戦略診断ツール',
    description:
      'SNS運用の現状を診断し、フォロワー増加・エンゲージメント向上のための最適なコンテンツ戦略を提案します。',
    price: '¥2,980',
    badge: 'おすすめ',
    gumroadUrl: 'https://gumroad.com/l/your-product-id-3',
    features: ['プラットフォーム別分析', 'コンテンツカレンダー生成', 'ハッシュタグ戦略'],
  },
]

export default function HomePage() {
  const posts = getAllBlogPosts().slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 text-center">
          <span className="mb-4 inline-block rounded-full border border-brand-accent/30 bg-brand-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-accent">
            診断ツール専門メディア
          </span>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
            あなたのビジネスを<br />
            <span className="text-brand-accent">診断</span>して加速させる
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-brand-muted">
            マーケティング・業務・SNS戦略の診断ツールで、
            ビジネスの課題を可視化。即実行できる改善プランを手に入れましょう。
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#tools"
              className="rounded-full bg-brand-accent px-8 py-3 text-base font-semibold text-white shadow-lg shadow-brand-accent/30 hover:bg-brand-accent-hover transition-all"
            >
              ツールを見る
            </a>
            <Link
              href="/blog"
              className="rounded-full border border-brand-border px-8 py-3 text-base font-semibold text-brand-text hover:border-brand-accent hover:text-brand-accent transition-all"
            >
              ブログを読む
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-brand-border bg-brand-surface py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-8 px-4 text-center">
          {[
            { value: '3,200+', label: 'ダウンロード数' },
            { value: '4.9', label: '平均評価（5点満点）' },
            { value: '94%', label: '顧客満足度' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-extrabold text-brand-accent">{value}</p>
              <p className="mt-1 text-sm text-brand-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section id="tools" className="py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-extrabold text-white">診断ツール一覧</h2>
            <p className="mt-3 text-brand-muted">Gumroadで即ダウンロード。すぐに診断を開始できます。</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {tools.map((tool) => (
              <div
                key={tool.id}
                className="flex flex-col rounded-2xl border border-brand-border bg-brand-surface p-6 transition-all hover:border-brand-accent hover:shadow-xl hover:shadow-brand-accent/10"
              >
                <div className="mb-4 flex items-start justify-between">
                  <span className="rounded-full bg-brand-accent/10 px-3 py-1 text-xs font-semibold text-brand-accent">
                    {tool.badge}
                  </span>
                  <span className="text-xl font-extrabold text-white">{tool.price}</span>
                </div>
                <h3 className="mb-3 text-lg font-bold text-white">{tool.title}</h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-brand-muted">{tool.description}</p>
                <ul className="mb-6 space-y-2">
                  {tool.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-brand-text">
                      <span className="text-brand-accent">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={tool.gumroadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full bg-brand-accent py-3 text-center text-sm font-bold text-white hover:bg-brand-accent-hover transition-colors"
                >
                  Gumroadで購入する
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent blog */}
      {posts.length > 0 && (
        <section className="py-20 border-t border-brand-border">
          <div className="mx-auto max-w-5xl px-4">
            <div className="mb-10 flex items-center justify-between">
              <h2 className="text-3xl font-extrabold text-white">最新記事</h2>
              <Link href="/blog" className="text-sm text-brand-accent hover:underline">
                全記事を見る →
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-12">
            <h2 className="mb-4 text-3xl font-extrabold text-white">
              今すぐ無料で診断してみませんか？
            </h2>
            <p className="mb-8 text-brand-muted">
              診断ツールのサンプルを無料でお試しいただけます。
              まずはどんな診断なのかを体験してみましょう。
            </p>
            <a
              href="#tools"
              className="inline-block rounded-full bg-brand-accent px-10 py-4 text-base font-bold text-white shadow-lg shadow-brand-accent/30 hover:bg-brand-accent-hover transition-all"
            >
              ツール一覧を見る
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
