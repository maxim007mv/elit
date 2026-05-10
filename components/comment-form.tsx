"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import {
  createCommentAction,
  initialCommentState,
} from "@/lib/actions/comments";
import { FormStatusButton } from "@/components/form-status-button";

type CommentFormProps = {
  postId: string;
};

export function CommentForm({ postId }: CommentFormProps) {
  const [state, formAction] = useActionState(
    createCommentAction,
    initialCommentState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (state.status !== "success" || !state.submittedAt) {
      return;
    }

    formRef.current?.reset();

    startTransition(() => {
      router.refresh();
    });
  }, [router, state.status, state.submittedAt]);

  return (
    <form action={formAction} className="comment-form" ref={formRef}>
      <input name="postId" type="hidden" value={postId} />

      <label className="field">
        <span>Комментарий</span>
        <textarea
          name="body"
          minLength={4}
          placeholder="Поделитесь мнением о публикации"
          required
          rows={5}
        />
      </label>

      {state.message ? (
        <p
          className={
            state.status === "error"
              ? "form-message form-message--error"
              : "form-message form-message--success"
          }
        >
          {state.message}
        </p>
      ) : null}

      <FormStatusButton
        className="button button--primary"
        idleLabel="Опубликовать комментарий"
        pendingLabel="Публикация..."
      />
    </form>
  );
}
