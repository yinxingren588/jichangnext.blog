"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BrandEntry } from "@/config/picks";

const CATEGORIES = ["全部", "主力首选", "综合精选", "性价比"] as const;

export function BrandsDirectory({ brands }: { brands: BrandEntry[] }) {
  const [category, setCategory] = useState<string>("全部");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return brands.filter((item) => {
      const matchCat = category === "全部" || item.category === category;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.lineArch.toLowerCase().includes(q) ||
        item.advantages.some((a) => a.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [brands, category, query]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={active ? "btn-primary" : "btn-secondary"}
                style={{ padding: "7px 14px", fontSize: "0.88rem" }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`搜索 ${brands.length} 家品牌、专线或优势...`}
          style={{
            background: "var(--surface)",
            color: "var(--text)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            padding: "8px 14px",
            minWidth: "260px",
            fontSize: "0.92rem",
          }}
        />
      </div>

      <div className="grid-3">
        {filtered.map((brand) => (
          <article
            key={brand.id}
            className="card"
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span className={brand.featured ? "pill pill-success" : "pill"}>
                #{brand.rank} · {brand.lineBadge}
              </span>
              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#d97706" }}>
                ★ {brand.rating}
              </span>
            </div>

            <div>
              <h3 style={{ margin: "0 0 2px", fontSize: "1.12rem" }}>
                {brand.name}
              </h3>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                {brand.lineArch} · 在线率 {brand.sla}
              </div>
            </div>

            <div
              style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                padding: "8px 10px",
                fontSize: "0.85rem",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-muted)" }}>价格</span>
                <strong style={{ color: "var(--accent)" }}>{brand.price}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-muted)" }}>流量</span>
                <strong>{brand.traffic}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-muted)" }}>速率</span>
                <strong>{brand.speed}</strong>
              </div>
            </div>

            <ul
              style={{
                margin: 0,
                paddingLeft: "16px",
                fontSize: "0.84rem",
                color: "#334155",
              }}
            >
              {brand.advantages.slice(0, 2).map((adv) => (
                <li key={adv} style={{ marginBottom: "3px" }}>
                  {adv}
                </li>
              ))}
            </ul>

            <div
              style={{
                marginTop: "auto",
                paddingTop: "6px",
                display: "flex",
                gap: "8px",
              }}
            >
              <a
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ flex: 1, justifyContent: "center", padding: "8px 10px", fontSize: "0.84rem" }}
              >
                直达官网 →
              </a>
              <Link
                href={`/brands/${brand.id}`}
                className="btn-secondary"
                style={{ flex: 1, justifyContent: "center", padding: "8px 10px", fontSize: "0.84rem" }}
              >
                {brand.plans.length} 档套餐
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
