import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { BRANDS, TOP_PICKS } from "@/config/picks";
import { PRESET_GOALS, SITE_CONFIG } from "@/config/site";
import { PickCard } from "@/components/PickCard";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
      {/* Hero */}
      <section
        className="card"
        style={{
          padding: "36px 28px",
          background:
            "radial-gradient(circle at top right, rgba(56,189,248,0.14), transparent 55%), var(--surface)",
        }}
      >
        <span className="pill" style={{ marginBottom: "14px" }}>
          独立选型指南 · 实测对比
        </span>
        <h1
          style={{
            margin: "0 0 12px",
            fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
            lineHeight: 1.22,
          }}
        >
          {SITE_CONFIG.name}：机场应该怎么选？哪一个才是首选？
        </h1>
        <p
          style={{
            margin: "0 0 22px",
            maxWidth: "700px",
            color: "var(--text-muted)",
            fontSize: "1.02rem",
          }}
        >
          {SITE_CONFIG.description}
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/picks" className="btn-primary">
            查看当前首选榜单 →
          </Link>
          <Link href="/posts/how-to-choose-airport" className="btn-secondary">
            新手必读：5 步选机场
          </Link>
          <Link href="/about" className="btn-secondary">
            查看博客预设目标
          </Link>
        </div>
      </section>

      {/* Top Picks */}
      <section>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "18px",
          }}
        >
          <div>
            <h2 style={{ margin: "0 0 4px", fontSize: "1.45rem" }}>
              哪一个才是首选？（场景化结论）
            </h2>
            <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.92rem" }}>
              先看核心推荐再做对比。以下为当前综合表现突出的首选梯队，共收录 {BRANDS.length} 家品牌供按需筛选。
            </p>
          </div>
          <Link href="/picks" style={{ color: "var(--accent)", fontSize: "0.92rem" }}>
            查看全部 {BRANDS.length} 家品牌 →
          </Link>
        </div>

        <div className="grid-3">
          {TOP_PICKS.map((pick) => (
            <PickCard key={pick.id} pick={pick} />
          ))}
        </div>
      </section>

      {/* Latest Posts */}
      <section>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "18px",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "1.45rem" }}>最新指南与评测</h2>
          <Link href="/posts" style={{ color: "var(--accent)", fontSize: "0.92rem" }}>
            查看全部 {posts.length} 篇 →
          </Link>
        </div>

        <div className="grid-2">
          {posts.slice(0, 6).map((post) => (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              className="card"
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.84rem",
                  color: "var(--text-muted)",
                }}
              >
                <span className="pill">{post.category}</span>
                <span>
                  {post.date} · {post.readingTime}
                </span>
              </div>
              <h3 style={{ margin: "4px 0 0", fontSize: "1.14rem" }}>
                {post.title}
              </h3>
              <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.92rem" }}>
                {post.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Preset Goals Overview */}
      <section>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "18px",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "1.45rem" }}>
            博客预设目标（next机场 运营路线图）
          </h2>
          <Link href="/about" style={{ color: "var(--accent)", fontSize: "0.92rem" }}>
            查看执行细节 →
          </Link>
        </div>

        <div className="grid-2">
          {PRESET_GOALS.map((goal) => (
            <div key={goal.id} className="card">
              <div
                style={{
                  fontSize: "0.82rem",
                  color: "var(--accent)",
                  fontWeight: 600,
                  marginBottom: "6px",
                }}
              >
                {goal.metric}
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: "1.1rem" }}>
                {goal.title}
              </h3>
              <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.92rem" }}>
                {goal.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
