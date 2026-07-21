import { promises as fs } from "fs";
import path from "path";

export type Article = {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image?: string;
  status: "published" | "draft";
};

const filePath = path.join(process.cwd(), "data", "articles.json");

export async function getArticles(): Promise<Article[]> {
  try {
    return JSON.parse(await fs.readFile(filePath, "utf8"));
  } catch {
    return [];
  }
}

export async function saveArticles(articles: Article[]) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(articles, null, 2), "utf8");
}
