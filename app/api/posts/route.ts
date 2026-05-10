import { listPosts } from "@/app/api/_store";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(
    listPosts().map((post) => ({
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      author: post.author,
      category: post.category,
      publishedAt: post.publishedAt,
    })),
  );
}
