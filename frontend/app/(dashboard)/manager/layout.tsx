import ManagerShell from "@/app/components/layouts/ManagerShell";
import { verifyToken } from "@/lib/auth/session";
import { TEST_ACCOUNTS } from "@/lib/data/testAccounts";
import type { SessionUser } from "@/types/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export const instant = false;

async function ManagerLayout({ children }: { children: ReactNode }) {
  const token = (await cookies()).get("session")?.value;
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) throw new Error("JWT_SECRET is not set in .env.local");
  const secret = new TextEncoder().encode(jwtSecret);
  const session = await verifyToken(token, secret);
  if (!session) redirect("/login");

  const account = TEST_ACCOUNTS.find((acc) => acc.id === session.id);
  if (!account) redirect("/login");

  const sessionUser: SessionUser = {
    name: account.name,
    role: account.role,
    position: account.position,
  };

  return <ManagerShell user={sessionUser}>{children}</ManagerShell>;
}

export default ManagerLayout;
