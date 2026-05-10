import type { Metadata } from "next";

import { auth } from "@/auth";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

export const metadata: Metadata = {
  title: "Elit Blog",
  description: "Функциональный прототип блога на Next.js с Auth.js и комментариями.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="ru">
      <body>
        <div className="page-bg" />
        <SiteHeader session={session} />
        <main className="shell page-content">{children}</main>
      </body>
    </html>
  );
}
