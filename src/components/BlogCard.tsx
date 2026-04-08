import Link from 'next/link'
import type { BlogPost } from '@/lib/mdx'

interface Props {
  post: BlogPost
}

export default function BlogCard({ post }: Props) {
  return (
    <article className="group rounded-xl border border-brand-border bg-brand-surface p-6 transition-all hover:border-brand-accent hover:shadow-lg hover:shadow-brand-accent/10">
      <div className="mb-3 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-brand-accent/10 px-2.5 py-0.5 text-xs font-medium text-brand-accent"
          >
            {tag}
          </span>
        ))}
      </div>
      <Link href={`/blog/${post.slug}`}>
        <h2 className="mb-2 text-lg font-bold text-white group-hover:text-brand-accent transition-colors line-clamp-2">
          {post.title}
        </h2>
      </Link>
      <p className="mb-4 text-sm text-brand-muted line-clamp-2">{post.description}</p>
      <div className="flex items-center justify-between text-xs text-brand-muted">
        <time dateTime={post.date}>{post.date.replace(/-/g, '/')}</time>
        <span>{post.readingTime}で読める</span>
      </div>
    </article>
  )
}
