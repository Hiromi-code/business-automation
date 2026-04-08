import type { Metadata } from 'next'
import { getAllBlogPosts } from '@/lib/mdx'
import BlogCard from '@/components/BlogCard'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({
  title: 'ブログ',
  description: 'マーケティング・業務改革・SNS戦略に関する最新情報をお届けします。',
  slug: 'blog',
})

export default function BlogPage() {
  const posts = getAllBlogPosts()

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-white">ブログ</h1>
        <p className="mt-3 text-brand-muted">
          マーケティング・業務改革・SNS戦略の最新ノウハウをお届けします
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="text-center text-brand-muted">記事はまだありません。</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
