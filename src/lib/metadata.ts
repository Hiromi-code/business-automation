export const siteConfig = {
  name: 'グローカル研究所',
  description: '診断ツールで自分のビジネスを加速させる。業務効率化・マーケティング診断ツールを提供。',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://your-domain.com',
  ogImage: '/og-default.png',
  twitterHandle: '@glocal_labo',
}

export function buildMetadata({
  title,
  description,
  slug,
  ogImage,
}: {
  title?: string
  description?: string
  slug?: string
  ogImage?: string
}) {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name
  const pageDesc = description ?? siteConfig.description
  const pageUrl = slug ? `${siteConfig.url}/${slug}` : siteConfig.url
  const pageOg = ogImage ?? siteConfig.ogImage

  return {
    title: pageTitle,
    description: pageDesc,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: pageUrl,
      siteName: siteConfig.name,
      images: [{ url: pageOg, width: 1200, height: 630, alt: pageTitle }],
      locale: 'ja_JP',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
      images: [pageOg],
      creator: siteConfig.twitterHandle,
    },
    alternates: {
      canonical: pageUrl,
    },
  }
}
