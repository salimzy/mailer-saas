import Link from "next/link"

const posts = [
  {
    slug: "launching-mailflow",
    title: "Launching Mailflow",
    excerpt:
      "Why we built Mailflow and how teams can send better campaigns faster.",
    date: "Dec 20, 2025",
    author: "Mailflow Team",
  },
  {
    slug: "improve-email-open-rates",
    title: "7 Ways to Improve Email Open Rates",
    excerpt:
      "Practical tips you can apply today to increase opens and clicks.",
    date: "Dec 15, 2025",
    author: "Growth Team",
  },
  {
    slug: "email-deliverability-basics",
    title: "Email Deliverability Basics",
    excerpt:
      "How to avoid spam filters and land in the inbox.",
    date: "Dec 10, 2025",
    author: "Engineering",
  },
]

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold">Blog</h1>
        <p className="mt-3 text-muted-foreground">
          Product updates, email marketing tips, and company news
        </p>
      </header>

      {/* Posts */}
      <section className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="rounded-xl border p-6 hover:shadow-md transition"
          >
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">
                {post.date} · {post.author}
              </p>

              <h2 className="text-xl font-semibold">
                {post.title}
              </h2>

              <p className="text-sm text-muted-foreground">
                {post.excerpt}
              </p>
            </div>

            <Link
              href={`/blog/${post.slug}`}
              className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
            >
              Read more →
            </Link>
          </article>
        ))}
      </section>
    </main>
  )
}
