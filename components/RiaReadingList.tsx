import Link from 'next/link'
import { getAllPosts } from '@/src/sanity/fetch'

export async function RiaReadingList() {
  const posts = await getAllPosts()
  if (!posts.length) return null

  return (
    <section aria-labelledby="ria-reading-title" className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <h2 id="ria-reading-title" className="text-2xl font-bold font-display mb-4">RIA compliance evidence: practical reading</h2>
      <p className="text-muted-foreground mb-6">Explore coverage gaps, annual reviews, marketing claims and the evidence behind supervisory decisions.</p>
      <ul className="grid gap-5 md:grid-cols-2">
        {posts.map((post) => (
          <li key={post._id}>
            <Link href={`/blog/${post.slug}`} className="text-vault-green-600 dark:text-vault-green-400 font-semibold hover:underline">{post.title.trim()}</Link>
            <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
