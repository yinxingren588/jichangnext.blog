import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  readingTime: string;
  featured?: boolean;
  verdict?: string;
}

export interface PostDetail extends PostMeta {
  html: string;
}

function estimateReadingTime(content: string): string {
  const plain = content.replace(/\s+/g, "");
  const minutes = Math.max(1, Math.ceil(plain.length / 450));
  return `${minutes} 分钟阅读`;
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf-8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? "2026-01-01"),
      category: String(data.category ?? "选购指南"),
      summary: String(data.summary ?? ""),
      readingTime: String(data.readingTime ?? estimateReadingTime(content)),
      featured: Boolean(data.featured),
      verdict: data.verdict ? String(data.verdict) : undefined,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): PostDetail | null {
  const filePath = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const html = marked.parse(content, { async: false }) as string;

  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? "2026-01-01"),
    category: String(data.category ?? "选购指南"),
    summary: String(data.summary ?? ""),
    readingTime: String(data.readingTime ?? estimateReadingTime(content)),
    featured: Boolean(data.featured),
    verdict: data.verdict ? String(data.verdict) : undefined,
    html,
  };
}
