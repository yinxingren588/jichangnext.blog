import Link from "next/link";
import { notFound } from "next/navigation";
import { BRANDS } from "@/config/picks";

export function generateStaticParams() {
  return BRANDS.map((b) => ({ id: b.id }));
}

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const brand = BRANDS.find((b) => b.id === id);

  if (!brand) {
    notFound();
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      <div>
        <Link href="/picks" style={{ color: "var(--accent)", fontSize: "0.92rem" }}>
          ← 返回全部 34 家机场榜单
        </Link>
      </div>

      {/* Header Summary Card */}
      <section className="card" style={{ padding: "28px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "10px" }}>
              <span className="pill pill-success">#{brand.rank} · {brand.lineBadge}</span>
              <span className="pill">{brand.category}</span>
              <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "#d97706" }}>
                ★ {brand.rating} / 5.0
              </span>
            </div>
            <h1 style={{ margin: "0 0 8px", fontSize: "2rem" }}>{brand.name}</h1>
            <p style={{ margin: 0, color: "var(--text-muted)" }}>
              专线架构：{brand.lineArch} · 在线率：{brand.sla} · 峰值速率：{brand.speed}
            </p>
          </div>

          <a
            href={brand.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: "12px 22px", fontSize: "1rem" }}
          >
            直达 {brand.name} 官网开通 →
          </a>
        </div>

        <div
          className="grid-3"
          style={{ marginTop: "20px", paddingTop: "18px", borderTop: "1px solid var(--border)" }}
        >
          <div style={{ background: "var(--surface-2)", padding: "12px 14px", borderRadius: "10px" }}>
            <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>起步价格</div>
            <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--accent)" }}>
              {brand.price}
            </div>
          </div>
          <div style={{ background: "var(--surface-2)", padding: "12px 14px", borderRadius: "10px" }}>
            <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>基础流量规格</div>
            <div style={{ fontSize: "1.1rem", fontWeight: 700 }}>{brand.traffic}</div>
          </div>
          <div style={{ background: "var(--surface-2)", padding: "12px 14px", borderRadius: "10px" }}>
            <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>特惠 / 年付参考</div>
            <div style={{ fontSize: "0.96rem", fontWeight: 600, color: "#b45309" }}>
              {brand.deal || "支持多周期套餐选择"}
            </div>
          </div>
        </div>
      </section>

      {/* Core Advantages & Tags */}
      <section className="grid-2">
        <div className="card">
          <h2 style={{ margin: "0 0 12px", fontSize: "1.22rem" }}>核心优势</h2>
          <ul style={{ margin: 0, paddingLeft: "20px", color: "#334155", lineHeight: 1.75 }}>
            {brand.advantages.map((adv) => (
              <li key={adv} style={{ marginBottom: "6px" }}>
                {adv}
              </li>
            ))}
          </ul>
        </div>

        <div className="card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <h2 style={{ margin: "0 0 10px", fontSize: "1.22rem" }}>流媒体与 AI 解锁支持</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {brand.unlockTags.map((tag) => (
                <span key={tag} className="pill pill-success">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 style={{ margin: "0 0 8px", fontSize: "1.02rem" }}>支持传输协议</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {brand.protocols.map((proto) => (
                <span key={proto} className="pill">
                  {proto}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Plans Table */}
      <section className="card" style={{ overflowX: "auto" }}>
        <h2 style={{ margin: "0 0 14px", fontSize: "1.25rem" }}>
          完整价格、流量与配套明细（共 {brand.plans.length} 档）
        </h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.9rem",
            minWidth: "720px",
          }}
        >
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)", textAlign: "left" }}>
              <th style={{ padding: "10px 8px" }}>套餐名称</th>
              <th style={{ padding: "10px 8px" }}>流量规格</th>
              <th style={{ padding: "10px 8px" }}>官方标价</th>
              <th style={{ padding: "10px 8px" }}>折后 / 周期特惠</th>
              <th style={{ padding: "10px 8px" }}>设备数</th>
              <th style={{ padding: "10px 8px" }}>核心亮点与适用人群</th>
            </tr>
          </thead>
          <tbody>
            {brand.plans.map((plan, idx) => (
              <tr
                key={`${plan.name}-${idx}`}
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <td style={{ padding: "12px 8px", fontWeight: 700 }}>{plan.name}</td>
                <td style={{ padding: "12px 8px", fontWeight: 600 }}>{plan.traffic}</td>
                <td style={{ padding: "12px 8px" }}>{plan.price}</td>
                <td style={{ padding: "12px 8px", color: "#b45309", fontWeight: 600 }}>
                  {plan.discount}
                </td>
                <td style={{ padding: "12px 8px" }}>{plan.devices}</td>
                <td style={{ padding: "12px 8px", color: "var(--text-muted)" }}>
                  {plan.highlights}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
