import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getAllBlogPosts, getBlogPost, getBlogSlugs } from '@/lib/mdx'
import { buildMetadata, siteConfig } from '@/lib/metadata'
import Link from 'next/link'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost(params.slug)
  if (!post) return {}
  return buildMetadata({
    title: post.title,
    description: post.description,
    slug: `blog/${post.slug}`,
    ogImage: post.ogImage,
  })
}

const mdxOptions = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [],
  },
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPost(params.slug)
  if (!post) notFound()

  const allPosts = getAllBlogPosts()
  const idx = allPosts.findIndex((p) => p.slug === params.slug)
  const prev = allPosts[idx + 1] ?? null
  const next = allPosts[idx - 1] ?? null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
    url: `${siteConfig.url}/blog/${post.slug}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-3xl px-4 py-16">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-brand-muted">
          <Link href="/" className="hover:text-brand-accent transition-colors">ホーム</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-brand-accent transition-colors">ブログ</Link>
          <span>/</span>
          <span className="text-brand-text line-clamp-1">{post.title}</span>
        </nav>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-brand-accent/10 px-3 py-1 text-xs font-medium text-brand-accent"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="mb-6 text-3xl font-extrabold leading-tight text-white md:text-4xl">
          {post.title}
        </h1>

        {/* Meta */}
        <div className="mb-10 flex items-center gap-4 border-b border-brand-border pb-6 text-sm text-brand-muted">
          <time dateTime={post.date}>{post.date.replace(/-/g, '/')}</time>
          <span>·</span>
          <span>{post.readingTime}で読める</span>
          <span>·</span>
          <span>{post.author}</span>
        </div>

        {/* Content */}
        <article className="prose prose-invert max-w-none">
          <MDXRemote source={post.content} options={mdxOptions} />
        </article>

        {/* Share */}
        <div className="mt-12 border-t border-brand-border pt-8">
          <p className="mb-4 text-sm font-semibold text-white">この記事をシェアする</p>
          <div className="flex gap-3">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`${siteConfig.url}/blog/${post.slug}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-brand-border px-4 py-2 text-sm text-brand-text hover:border-brand-accent hover:text-brand-accent transition-colors"
            >
              X (Twitter)
            </a>
          </div>
        </div>

        {/* Prev / Next */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {prev && (
            <Link
              href={`/blog/${prev.slug}`}
              className="rounded-xl border border-brand-border bg-brand-surface p-5 hover:border-brand-accent transition-colors"
            >
              <p className="mb-1 text-xs text-brand-muted">← 前の記事</p>
              <p className="font-semibold text-white line-clamp-2">{prev.title}</p>
            </Link>
          )}
          {next && (
            <Link
              href={`/blog/${next.slug}`}
              className="rounded-xl border border-brand-border bg-brand-surface p-5 hover:border-brand-accent transition-colors md:col-start-2 text-right"
            >
              <p className="mb-1 text-xs text-brand-muted">次の記事 →</p>
              <p className="font-semibold text-white line-clamp-2">{next.title}</p>
            </Link>
          )}
        </div>
      </div>
    </>
  )
}
