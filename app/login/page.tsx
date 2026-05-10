import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { LoginForm } from "@/components/login-form";

type LoginPageProps = {
  searchParams: Promise<{
    callbackUrl?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await auth();
  const { callbackUrl } = await searchParams;

  if (session) {
    redirect(callbackUrl || "/account");
  }

  return (
    <section className="auth-layout">
      <div className="auth-panel auth-panel--accent">
        <p className="eyebrow">Auth.js</p>
        <h1>Кастомная страница входа</h1>
        <p>
          Для демонстрации используется Credentials provider. После входа вы
          сможете комментировать посты и открыть личный кабинет.
        </p>

        <div className="credentials-card">
          <strong>Демо-аккаунты</strong>
          <p>
            <code>anna@example.com</code> / <code>demo12345</code>
            <br />
            <code>ivan@example.com</code> / <code>demo12345</code>
          </p>
        </div>
      </div>

      <div className="auth-panel">
        <div className="stack-md">
          <div>
            <p className="eyebrow">Вход</p>
            <h2>Авторизация пользователя</h2>
          </div>
          <LoginForm callbackUrl={callbackUrl || "/account"} />
        </div>
      </div>
    </section>
  );
}
