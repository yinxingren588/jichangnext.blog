"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { SITE_CONFIG } from "@/config/site";

export function PostsExplorer({ posts }: { posts: PostMeta[] }) {
  const [category, setCategory] = useState<string>("全部");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCat = category === "全部" || post.category === category;
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [posts, category, query]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "14px",
          marginBottom: "22px",
        }}
      >
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {SITE_CONFIG.categories.map((cat) => {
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
          placeholder="搜索文章标题或关键词..."
          style={{
            background: "var(--surface)",
            color: "var(--text)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            padding: "8px 14px",
            minWidth: "240px",
            fontSize: "0.92rem",
          }}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ color: "var(--text-muted)" }}>
          没有找到匹配的文章，请尝试切换分类或清空搜索词。
        </div>
      ) : (
        <div className="grid-2">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              className="card"
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.84rem",
                  color: "var(--text-muted)",
                }}
              >
                <span className="pill">{post.category}</span>
                <span>
                  {post.date} · {post.readingTime}
                </span>
              </div>
              <h2 style={{ margin: 0, fontSize: "1.18rem", lineHeight: 1.4 }}>
                {post.title}
              </h2>
              <p
                style={{
                  margin: 0,
                  color: "var(--text-muted)",
                  fontSize: "0.94rem",
                }}
              >
                {post.summary}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
