import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

const demoUsers = [
  {
    id: "anna-smirnova",
    name: "Анна Смирнова",
    email: "anna@example.com",
    password: "demo12345",
    role: "reader",
  },
  {
    id: "ivan-petrov",
    name: "Иван Петров",
    email: "ivan@example.com",
    password: "demo12345",
    role: "reader",
  },
] as const;

export const { auth, handlers, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET ?? "development-only-secret-change-me",
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize(credentials) {
        const email = String(credentials.email ?? "").trim().toLowerCase();
        const password = String(credentials.password ?? "");

        const user = demoUsers.find(
          (candidate) =>
            candidate.email.toLowerCase() === email &&
            candidate.password === password,
        );

        if (!user) {
          return null;
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role ?? "reader";
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.role = typeof token.role === "string" ? token.role : "reader";
      }

      return session;
    },
  },
});
