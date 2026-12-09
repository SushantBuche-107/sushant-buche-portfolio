import { Rss, Search } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { ArticleCard } from "@/components/portfolio/ArticleCard";
import { Newsletter } from "@/components/blog/Newsletter";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { getPublishedArticles } from "@/lib/portfolio";
import { Seo } from "@/lib/seo";

export default function BlogPage(): React.ReactElement {
  const articles = getPublishedArticles();
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "";
  const query = params.get("q") ?? "";
  const tag = params.get("tag") ?? "all";
  const categories = [
    ...new Set(articles.map((article) => article.category ?? "Engineering")),
  ].sort();
  const tags = [...new Set(articles.flatMap((article) => article.tags))].sort();
  const update = (key: string, value: string): void => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const filtered = articles.filter(
    (article) =>
      (!category || (article.category ?? "Engineering") === category) &&
      (tag === "all" || article.tags.includes(tag)) &&
      [article.title, article.summary, article.category ?? "Engineering", ...article.tags]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <Seo
        title="Field Notes"
        description="Interactive tutorials on web development, AI automation, and business workflows."
        path="/blog"
      />
      <PageHeader
        title="Field notes from building software"
        description="I write practical guides about the web, AI, and the tricky parts of getting software to work in the real world."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]}
      />
      <Container>
        <div className="grid gap-8 pb-20 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div>
            <h2 className="sr-only">All posts</h2>
            <div className="mb-6 flex flex-wrap items-end gap-3">
              <label className="grid min-w-0 flex-1 gap-1 text-sm">
                Search posts
                <span className="flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-3">
                  <Search size={17} aria-hidden="true" />
                  <input
                    type="search"
                    className="min-h-11 w-full bg-transparent"
                    value={query}
                    onChange={(event) => update("q", event.target.value)}
                  />
                </span>
              </label>
              <label className="grid gap-1 text-sm">
                Category
                <select
                  className="min-h-11 rounded-lg border border-line-strong bg-surface px-3"
                  value={category}
                  onChange={(event) => update("category", event.target.value)}
                >
                  <option value="">All categories</option>
                  {categories.map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1 text-sm">
                Tag
                <select
                  className="min-h-11 max-w-48 rounded-lg border border-line-strong bg-surface px-3"
                  value={tag}
                  onChange={(event) =>
                    update("tag", event.target.value === "all" ? "" : event.target.value)
                  }
                >
                  <option value="all">All tags</option>
                  {tags.map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
            </div>
            <p className="mb-4 text-sm text-ink-muted" role="status">
              {filtered.length === 0
                ? "No posts match. Try another search or category."
                : `${filtered.length} ${filtered.length === 1 ? "post" : "posts"}`}
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              {filtered.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
          <aside className="space-y-6">
            <section className="surface-card rounded-2xl p-5" aria-labelledby="popular-posts">
              <h2 id="popular-posts" className="text-display-sm">
                Popular posts
              </h2>
              <p className="mt-2 text-sm text-ink-muted">My picks for getting started.</p>
              <ul className="mt-4 space-y-3">
                {articles
                  .filter((article) => article.popular)
                  .map((article) => (
                    <li key={article.slug}>
                      <Link
                        className="text-accent-cyan underline underline-offset-4"
                        to={`/blog/${article.slug}`}
                      >
                        {article.title}
                      </Link>
                    </li>
                  ))}
              </ul>
              <a
                className="mt-5 inline-flex items-center gap-2 text-accent-cyan underline underline-offset-4"
                href="/rss.xml"
              >
                <Rss size={16} aria-hidden="true" /> RSS feed
              </a>
            </section>
            <Newsletter />
          </aside>
        </div>
      </Container>
    </>
  );
}
