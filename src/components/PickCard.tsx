import Link from "next/link";
import type { BrandEntry } from "@/config/picks";

export function PickCard({ pick }: { pick: BrandEntry }) {
  return (
    <article
      className="card"
      style={{ display: "flex", flexDirection: "column", gap: "12px" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span className="pill pill-success">{pick.badge}</span>
          <span style={{ fontSize: "0.84rem", fontWeight: 700, color: "#d97706" }}>
            ★ {pick.rating}
          </span>
        </div>
        <span style={{ fontSize: "0.8rem", color: "var(--success)", fontWeight: 600 }}>
          在线率 {pick.sla}
        </span>
      </div>

      <div>
        <h3 style={{ margin: "0 0 4px", fontSize: "1.2rem" }}>{pick.name}</h3>
        <div style={{ fontSize: "0.85rem", color: "var(--accent)", fontWeight: 600 }}>
          {pick.lineBadge} · {pick.lineArch}
        </div>
      </div>

      <div
        style={{
          fontSize: "0.88rem",
          background: "var(--surface-2)",
          padding: "10px 12px",
          borderRadius: "10px",
          border: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "var(--text-muted)" }}>起步价格</span>
          <strong style={{ color: "var(--accent)" }}>{pick.price}</strong>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "var(--text-muted)" }}>基础流量</span>
          <strong>{pick.traffic}</strong>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "var(--text-muted)" }}>峰值速率</span>
          <strong>{pick.speed}</strong>
        </div>
        {pick.deal && (
          <div
            style={{
              marginTop: "2px",
              fontSize: "0.8rem",
              color: "#b45309",
              background: "#fef3c7",
              padding: "4px 8px",
              borderRadius: "6px",
            }}
          >
            优惠：{pick.deal}
          </div>
        )}
      </div>

      <ul
        style={{
          margin: 0,
          paddingLeft: "18px",
          fontSize: "0.88rem",
          color: "#334155",
        }}
      >
        {pick.advantages.slice(0, 3).map((adv) => (
          <li key={adv} style={{ marginBottom: "4px" }}>
            {adv}
          </li>
        ))}
      </ul>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {pick.protocols.slice(0, 4).map((p) => (
          <span
            key={p}
            style={{
              fontSize: "0.75rem",
              padding: "2px 7px",
              borderRadius: "6px",
              background: "var(--surface-2)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
            }}
          >
            {p}
          </span>
        ))}
      </div>

      <div
        style={{
          marginTop: "auto",
          paddingTop: "6px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <a
          href={pick.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ width: "100%", justifyContent: "center" }}
        >
          直达官网 / 注册体验 →
        </a>
        <Link
          href={`/brands/${pick.id}`}
          className="btn-secondary"
          style={{ width: "100%", justifyContent: "center", fontSize: "0.86rem" }}
        >
          查看 {pick.plans.length} 档完整价格与配套
        </Link>
      </div>
    </article>
  );
}
