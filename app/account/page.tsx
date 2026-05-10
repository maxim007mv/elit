import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { LogoutButton } from "@/components/logout-button";

export default async function AccountPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/account");
  }

  return (
    <section className="account-card">
      <p className="eyebrow">Профиль</p>
      <h1>Личный кабинет</h1>
      <p className="muted-text">
        Страница доступна только авторизованным пользователям.
      </p>

      <dl className="profile-grid">
        <div>
          <dt>Имя</dt>
          <dd>{session.user.name}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{session.user.email}</dd>
        </div>
        <div>
          <dt>ID пользователя</dt>
          <dd>{session.user.id}</dd>
        </div>
        <div>
          <dt>Роль</dt>
          <dd>{session.user.role}</dd>
        </div>
      </dl>

      <div className="account-card__actions">
        <LogoutButton />
      </div>
    </section>
  );
}
