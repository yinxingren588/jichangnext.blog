import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article style={{ maxWidth: "780px", margin: "0 auto" }}>
      <div style={{ marginBottom: "18px" }}>
        <Link
          href="/posts"
          style={{ color: "var(--accent)", fontSize: "0.92rem" }}
        >
          ← 返回文章列表
        </Link>
      </div>

      <header style={{ marginBottom: "24px" }}>
        <div
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "center",
            marginBottom: "10px",
            fontSize: "0.88rem",
            color: "var(--text-muted)",
          }}
        >
          <span className="pill">{post.category}</span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>
        <h1 style={{ margin: "0 0 12px", fontSize: "2rem", lineHeight: 1.3 }}>
          {post.title}
        </h1>
        <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "1.02rem" }}>
          {post.summary}
        </p>
      </header>

      {post.verdict && (
        <aside
          className="card"
          style={{
            marginBottom: "28px",
            borderColor: "rgba(56, 189, 248, 0.4)",
            background: "rgba(56, 189, 248, 0.08)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              color: "var(--accent)",
              marginBottom: "4px",
              fontSize: "0.92rem",
            }}
          >
            核心结论（TL;DR）
          </div>
          <div style={{ fontSize: "0.98rem" }}>{post.verdict}</div>
        </aside>
      )}

      <div
        className="prose"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </article>
  );
}
