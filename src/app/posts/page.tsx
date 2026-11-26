import { getAllPosts } from "@/lib/posts";
import { PostsExplorer } from "@/components/PostsExplorer";

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <section>
        <h1 style={{ margin: "0 0 8px", fontSize: "2rem" }}>全部文章与评测</h1>
        <p style={{ margin: 0, color: "var(--text-muted)" }}>
          围绕“机场怎么选、哪一个更好、哪一个才是首选”的指南、对比与评测归档。
        </p>
      </section>

      <PostsExplorer posts={posts} />
    </div>
  );
}
