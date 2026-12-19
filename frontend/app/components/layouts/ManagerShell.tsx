"use client";

import { ReactNode, useState } from "react";
import ManagerHeader from "./ManagerHeader";
import ManagerSideBar from "./ManagerSideBar";
// WRONG: TestAccount includes the password; client components only need SessionUser
// import { TestAccount } from "@/types/auth";
import type { SessionUser } from "@/types/auth";

function ManagerShell({ children, user }: { children: ReactNode; user: SessionUser }) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <>
      <ManagerSideBar
        open={navOpen}
        onClose={() => setNavOpen(false)}
        user={user}
      />
      <div className="min-h-screen lg:pl-58">
        <ManagerHeader onOpenNav={() => setNavOpen(true)} />
        <main className="mx-auto max-w-350 px-4 py-6 lg:px-8">{children}</main>
      </div>
    </>
  );
}

export default ManagerShell;
