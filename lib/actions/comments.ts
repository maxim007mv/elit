"use server";

import { revalidatePath } from "next/cache";

import { auth } from "@/auth";
import { createComment, getPostById } from "@/app/api/_store";

export type CommentActionState = {
  status: "idle" | "success" | "error";
  message: string;
  submittedAt?: number;
};

export const initialCommentState: CommentActionState = {
  status: "idle",
  message: "",
};

export async function createCommentAction(
  _previousState: CommentActionState,
  formData: FormData,
): Promise<CommentActionState> {
  const session = await auth();

  if (!session?.user?.email || !session.user.name) {
    return {
      status: "error",
      message: "Гостям недоступна отправка комментариев. Выполните вход.",
      submittedAt: Date.now(),
    };
  }

  const postId = String(formData.get("postId") ?? "");
  const body = String(formData.get("body") ?? "").trim();

  if (!postId || !getPostById(postId)) {
    return {
      status: "error",
      message: "Пост не найден.",
      submittedAt: Date.now(),
    };
  }

  if (body.length < 4) {
    return {
      status: "error",
      message: "Комментарий должен содержать минимум 4 символа.",
      submittedAt: Date.now(),
    };
  }

  createComment({
    postId,
    authorName: session.user.name,
    authorEmail: session.user.email,
    body,
  });

  revalidatePath(`/posts/${postId}`);

  return {
    status: "success",
    message: "Комментарий опубликован.",
    submittedAt: Date.now(),
  };
}
