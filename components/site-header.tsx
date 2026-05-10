import Link from "next/link";

import type { Session } from "next-auth";

import { LogoutButton } from "@/components/logout-button";

type SiteHeaderProps = {
  session: Session | null;
};

export function SiteHeader({ session }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link className="brand" href="/">
          <span className="brand__mark">E</span>
          <span>
            <strong>Elit Blog</strong>
            <small>Next.js prototype</small>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Основная навигация">
          <Link href="/">Посты</Link>
          {session ? <Link href="/account">Личный кабинет</Link> : <Link href="/login">Вход</Link>}
        </nav>

        <div className="session-chip">
          {session ? (
            <>
              <div>
                <strong>{session.user?.name}</strong>
                <small>{session.user?.email}</small>
              </div>
              <LogoutButton />
            </>
          ) : (
            <span>Гость</span>
          )}
        </div>
      </div>
    </header>
  );
}
