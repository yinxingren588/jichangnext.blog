import Link from "next/link";
import { PRESET_GOALS, SITE_CONFIG } from "@/config/site";

export default function AboutPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      <section>
        <span className="pill" style={{ marginBottom: "10px" }}>
          关于我们 · 评测准则
        </span>
        <h1 style={{ margin: "0 0 10px", fontSize: "2rem" }}>
          关于 {SITE_CONFIG.name} 与核心目标
        </h1>
        <p style={{ margin: 0, color: "var(--text-muted)", maxWidth: "760px" }}>
          {SITE_CONFIG.name} 是一个专注于跨境网络选型与机场对比的独立内容博客。我们不堆砌晦涩的网络概念，而是围绕读者最关心的三个问题持续产出实操指南：**机场应该怎么选、不同预算选哪一个比较好、哪一个才是真正省心的首选**。
        </p>
      </section>

      <section className="grid-2">
        {PRESET_GOALS.map((goal) => (
          <div key={goal.id} className="card">
            <div
              style={{
                fontSize: "0.84rem",
                color: "var(--accent)",
                fontWeight: 600,
                marginBottom: "6px",
              }}
            >
              {goal.metric}
            </div>
            <h2 style={{ margin: "0 0 10px", fontSize: "1.2rem" }}>
              {goal.title}
            </h2>
            <p style={{ margin: "0 0 12px", color: "var(--text-muted)" }}>
              {goal.description}
            </p>
            <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "0.92rem" }}>
              {goal.actionItems.map((item) => (
                <li key={item} style={{ marginBottom: "4px" }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="card">
        <h2 style={{ margin: "0 0 12px", fontSize: "1.22rem" }}>
          我们的 4 项选型与推荐原则
        </h2>
        <ul style={{ margin: 0, paddingLeft: "20px", color: "#334155", lineHeight: 1.8 }}>
          <li>
            <strong>晚高峰优先原则</strong>：不看白天跑分，重点关注每晚 20:00 - 23:00 的真实连通率与 4K 缓冲速度。
          </li>
          <li>
            <strong>月付试错原则</strong>：任何品牌初次入手均建议先选月付或小流量套餐，确认本地宽带适配后再长期续费。
          </li>
          <li>
            <strong>场景匹配原则</strong>：日常办公、AI 工具（ChatGPT / Claude）、流媒体解锁与低价备用的需求各不相同，拒绝“一刀切”推荐。
          </li>
          <li>
            <strong>主备分离原则</strong>：重要工作场景永远建议准备“1 个高稳主力 + 1 个低成本备用”，彻底告别断联焦虑。
          </li>
        </ul>
        <div style={{ marginTop: "18px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/picks" className="btn-primary">
            查看首选榜单 →
          </Link>
          <Link href="/posts" className="btn-secondary">
            浏览全部选购指南
          </Link>
        </div>
      </section>
    </div>
  );
}
