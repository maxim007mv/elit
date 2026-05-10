"use client";

import { useActionState } from "react";

import { loginAction, type LoginActionState } from "@/lib/actions/auth";
import { FormStatusButton } from "@/components/form-status-button";

const initialState: LoginActionState = {};

type LoginFormProps = {
  callbackUrl: string;
};

export function LoginForm({ callbackUrl }: LoginFormProps) {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="auth-form">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <label className="field">
        <span>Email</span>
        <input
          autoComplete="email"
          defaultValue="anna@example.com"
          name="email"
          placeholder="anna@example.com"
          required
          type="email"
        />
      </label>

      <label className="field">
        <span>Пароль</span>
        <input
          autoComplete="current-password"
          defaultValue="demo12345"
          minLength={6}
          name="password"
          placeholder="Введите пароль"
          required
          type="password"
        />
      </label>

      {state.error ? <p className="form-message form-message--error">{state.error}</p> : null}

      <FormStatusButton
        className="button button--primary button--wide"
        idleLabel="Войти"
        pendingLabel="Проверка данных..."
      />
    </form>
  );
}
