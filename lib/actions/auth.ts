"use server";

import { redirect } from "next/navigation";
import { AuthError } from "next-auth";

import { signIn, signOut } from "@/auth";

export type LoginActionState = {
  error?: string;
};

export async function loginAction(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const callbackUrl = String(formData.get("callbackUrl") ?? "/account");

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: callbackUrl || "/account",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error:
          error.type === "CredentialsSignin"
            ? "Неверный email или пароль."
            : "Не удалось выполнить вход. Повторите попытку.",
      };
    }

    throw error;
  }

  redirect(callbackUrl || "/account");
}

export async function logoutAction() {
  await signOut({
    redirectTo: "/",
  });
}
