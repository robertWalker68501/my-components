import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

function parseAdminEmails(): string[] {
  const raw = process.env.ADMIN_EMAILS?.trim();
  if (!raw) return [];
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminUser(user: {
  email: string;
  role?: string | null;
}): boolean {
  if (user.role === "admin") return true;
  const email = user.email.toLowerCase();
  return parseAdminEmails().includes(email);
}

export async function requireAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect("/sign-in?callbackUrl=/admin");
  }
  if (!isAdminUser(session.user)) {
    redirect("/");
  }
  return session;
}
