import { getPostById, listCommentsByPostId } from "@/app/api/_store";

export const dynamic = "force-dynamic";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, context: Context) {
  const { id } = await context.params;
  const post = getPostById(id);

  if (!post) {
    return Response.json({ message: "Post not found" }, { status: 404 });
  }

  return Response.json({
    ...post,
    commentsCount: listCommentsByPostId(post.id).length,
  });
}
