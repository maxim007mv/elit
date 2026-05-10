import { logoutAction } from "@/lib/actions/auth";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button className="button button--ghost" type="submit">
        Выйти
      </button>
    </form>
  );
}
