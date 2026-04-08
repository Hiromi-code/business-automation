# グローカル研究所 Website

Next.js 14 + Tailwind CSS で構築した診断ツール販売・ブログサイトです。

---

## 技術スタック

| 技術 | バージョン | 用途 |
|------|-----------|------|
| Next.js | 14.x | フレームワーク（App Router） |
| TypeScript | 5.x | 型安全な開発 |
| Tailwind CSS | 3.x | スタイリング |
| next-mdx-remote | 5.x | MDXコンテンツ処理 |
| gray-matter | 4.x | Frontmatter解析 |

---

## セットアップ

### 前提条件

- Node.js 18.x 以上
- npm / yarn / pnpm

### インストール

```bash
# リポジトリをクローン
git clone <your-repo-url>
cd <project-dir>

# 依存パッケージをインストール
npm install

# 環境変数の設定
cp .env.local.example .env.local
# .env.local を編集してサイトURLを設定
```

### 開発サーバー起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

---

## 環境変数

`.env.local` に以下を設定してください：

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

---

## ブログ記事の書き方

`content/blog/` フォルダに `.mdx` または `.md` ファイルを追加します。

```
content/
  blog/
    your-article-slug.mdx
```

### Frontmatter の書式

```yaml
---
title: 記事タイトル
description: 記事の説明文（SEOメタ説明に使用）
date: 2026-01-01
author: 著者名
tags: [タグ1, タグ2]
ogImage: /og-images/your-image.png  # オプション
---
```

記事本文はMarkdown/MDX形式で記述できます。

---

## ページ構成

| パス | 説明 |
|------|------|
| `/` | ホームページ（ヒーロー・ツール一覧・最新記事） |
| `/blog` | ブログ記事一覧 |
| `/blog/[slug]` | 個別記事ページ（MDXレンダリング） |
| `/sitemap.xml` | サイトマップ（自動生成） |
| `/robots.txt` | robots.txt（自動生成） |

---

## カスタマイズ

### ブランドカラーの変更

`tailwind.config.ts` の `colors.brand` を編集：

```ts
brand: {
  bg: '#0f1117',        // 背景色
  accent: '#e87c3a',    // アクセントカラー
  ...
}
```

### Gumroad URLの変更

`src/app/page.tsx` の `tools` 配列内の `gumroadUrl` を更新：

```ts
const tools = [
  {
    gumroadUrl: 'https://gumroad.com/l/YOUR-PRODUCT-ID',
    ...
  }
]
```

### サイト情報の変更

`src/lib/metadata.ts` の `siteConfig` を編集：

```ts
export const siteConfig = {
  name: 'あなたのサイト名',
  description: 'サイトの説明文',
  url: 'https://your-domain.com',
  twitterHandle: '@your_handle',
}
```

---

## ビルド

```bash
npm run build
npm run start
```

---

## Vercelへのデプロイ

### 方法1: Vercel CLI

```bash
# Vercel CLIのインストール
npm i -g vercel

# デプロイ
vercel

# 本番デプロイ
vercel --prod
```

### 方法2: GitHubリポジトリ連携（推奨）

1. GitHubにリポジトリをプッシュ
2. [vercel.com](https://vercel.com) でアカウント作成
3. "Import Project" でGitHubリポジトリを選択
4. 環境変数を設定：
   - `NEXT_PUBLIC_SITE_URL` = `https://your-vercel-domain.vercel.app`
5. "Deploy" をクリック

mainブランチへのプッシュで自動デプロイされます。

### カスタムドメインの設定

Vercelダッシュボード → プロジェクト → Settings → Domains で独自ドメインを追加できます。

---

## Google Search Console の設定

1. [search.google.com/search-console](https://search.google.com/search-console) にアクセス
2. プロパティを追加（URLプレフィックス方式）
3. サイトの確認（HTMLタグ方式を推奨）
4. `src/app/layout.tsx` の `metadata` に確認コードを追加：
   ```ts
   verification: {
     google: 'YOUR-VERIFICATION-CODE',
   }
   ```
5. サイトマップを送信: `https://your-domain.com/sitemap.xml`

---

## フォルダ構成

```
├── content/
│   └── blog/              # MDXブログ記事
├── public/                # 静的ファイル（画像など）
├── src/
│   ├── app/
│   │   ├── layout.tsx     # ルートレイアウト
│   │   ├── page.tsx       # ホームページ
│   │   ├── globals.css    # グローバルスタイル
│   │   ├── sitemap.ts     # サイトマップ生成
│   │   ├── robots.ts      # robots.txt生成
│   │   ├── not-found.tsx  # 404ページ
│   │   └── blog/
│   │       ├── page.tsx          # ブログ一覧
│   │       └── [slug]/page.tsx   # 個別記事
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── BlogCard.tsx
│   └── lib/
│       ├── mdx.ts         # MDX処理ユーティリティ
│       └── metadata.ts    # メタデータ生成
├── .env.local.example
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```
