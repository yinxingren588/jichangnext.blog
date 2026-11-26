import Link from "next/link";
import { BRANDS, TOP_PICKS } from "@/config/picks";
import { PickCard } from "@/components/PickCard";
import { BrandsDirectory } from "@/components/BrandsDirectory";

export default function PicksPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
      <section>
        <span className="pill" style={{ marginBottom: "10px" }}>
          首选榜单 · 全品牌直达
        </span>
        <h1 style={{ margin: "0 0 10px", fontSize: "2rem" }}>
          选择哪一个比较好？哪一个才是首选？
        </h1>
        <p style={{ margin: 0, color: "var(--text-muted)", maxWidth: "740px" }}>
          本站共收录 {BRANDS.length} 家机场品牌。上方展示当前重点推荐的“首选”方案，下方支持按分类与关键词检索全部品牌并直达官网。
        </p>
      </section>

      <section>
        <h2 style={{ margin: "0 0 16px", fontSize: "1.35rem" }}>
          当前首选推荐
        </h2>
        <div className="grid-3">
          {TOP_PICKS.map((pick) => (
            <PickCard key={pick.id} pick={pick} />
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ margin: "0 0 16px", fontSize: "1.35rem" }}>
          全部收录品牌（共 {BRANDS.length} 家）
        </h2>
        <BrandsDirectory brands={BRANDS} />
      </section>

      <section className="card">
        <h2 style={{ margin: "0 0 10px", fontSize: "1.2rem" }}>
          下单前 3 条避坑检查
        </h2>
        <ol style={{ margin: 0, paddingLeft: "20px", color: "#334155" }}>
          <li>一律先选择月付测试自己所在地区与宽带的晚高峰（20:00-23:00）表现。</li>
          <li>确认主力地区节点是否为 1x 倍率，避免被高倍率快速消耗流量。</li>
          <li>主力 + 备用组合永远比把所有预算押注在一家年付更稳妥。</li>
        </ol>
        <div style={{ marginTop: "16px" }}>
          <Link href="/posts/how-to-choose-airport" className="btn-secondary">
            阅读完整《机场选购指南》 →
          </Link>
        </div>
      </section>
    </div>
  );
}
