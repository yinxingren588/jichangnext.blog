import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <strong style={{ color: "var(--text)" }}>{SITE_CONFIG.name}</strong>
          <p style={{ margin: "6px 0 0" }}>{SITE_CONFIG.tagline}</p>
        </div>
        <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
          <Link href="/picks">首选榜单</Link>
          <Link href="/posts">全部文章</Link>
          <Link href="/about">预设目标</Link>
        </div>
      </div>
    </footer>
  );
}
