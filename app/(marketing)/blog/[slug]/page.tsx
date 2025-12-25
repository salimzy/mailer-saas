export default function BlogPostPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">
          Blog Post Title
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Dec 20, 2025 · Mailflow Team
        </p>
      </header>

      <div className="prose prose-neutral max-w-none">
        <p>
          This is where your blog content goes. You can render MDX,
          Markdown, or CMS content here.
        </p>

        <h2>Why this matters</h2>
        <p>
          Educational content builds trust and drives inbound leads.
        </p>
      </div>
    </article>
  )
}
