import { LuLogOut } from "react-icons/lu";
import { PLACEHOLDER } from "@/lib/data/placeholder";
import { logout } from "@/app/actions/auth";
// WRONG: TestAccount includes the password; client components only need SessionUser
// import { TestAccount } from "@/types/auth";
import type { SessionUser } from "@/types/auth";

type Prop = {
  user: SessionUser;
};

function UserCard({ user }: Prop) {
  const { name, role, position } = user;

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="mt-auto border-t border-line p-3">
      <div className="flex items-center gap-2.5 rounded-md px-2 py-1.5">
        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-hover text-[11px] font-semibold text-txt">
          {initials}
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="truncate text-[13px] font-medium text-ink">
            {name}
          </div>
          <div className="truncate text-[11px] text-txt-muted">
            {role} · {position}
          </div>
        </div>
        <form action={logout}>
          <button
            type="submit"
            title="Sign out"
            aria-label="Sign out"
            className="inline-flex size-8 items-center justify-center rounded-md text-txt-muted transition-colors hover:bg-hover hover:text-ink"
          >
            <LuLogOut className="size-4" aria-hidden />
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserCard;
