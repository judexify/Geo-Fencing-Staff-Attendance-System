"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PLACEHOLDER } from "@/lib/data/placeholder";
import { MANAGER_NAV } from "./managerNav";
import UserCard from "../ui/UserCard";
import Logo from "../ui/Logo";
// WRONG: TestAccount includes the password; client components only need SessionUser
// import { TestAccount } from "@/types/auth";
import type { SessionUser } from "@/types/auth";

type Props = {
  /** Mobile only: whether the drawer is open. Always visible from lg up. */
  open: boolean;
  onClose: () => void;
  user: SessionUser;
};

function ManagerSideBar({ open, onClose, user }: Props) {
  const pathname = usePathname();

  return (
    <>
      <aside
        id="manager-sidebar"
        className={`fixed inset-y-0 left-0 z-40 flex w-58 flex-col border-r border-line bg-surface transition-transform duration-200 lg:translate-x-0 ${
          open
            ? "translate-x-0 shadow-[0_8px_24px_-8px_rgb(24_24_27/0.12)]"
            : "-translate-x-full"
        }`}
      >
        <Logo />

        <div className="px-3 pt-5 pb-1 text-[11px] font-medium tracking-[0.06em] text-txt-faint uppercase">
          Management
        </div>

        <nav className="flex flex-col gap-0.5" aria-label="Manager">
          {MANAGER_NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            const count =
              href === "/manager/leaves" ? PLACEHOLDER.pendingLeave : 0;
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`mx-2 flex h-9 items-center gap-2.5 rounded-md px-2.5 text-[13px] transition-colors ${
                  active
                    ? "bg-ink font-medium text-white"
                    : "text-txt-muted hover:bg-hover hover:text-ink"
                }`}
              >
                <Icon className="size-4 shrink-0" aria-hidden />
                <span>{label}</span>
                {count > 0 && (
                  <span
                    className={`ml-auto rounded-full px-1.5 text-[11px] font-medium ${
                      active ? "bg-white/15 text-white" : "bg-late-bg text-late"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <UserCard user={user} />
      </aside>

      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-35 bg-ink/30 lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
    </>
  );
}

export default ManagerSideBar;
