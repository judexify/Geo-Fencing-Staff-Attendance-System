import type { TestAccount } from "@/types/auth";

type Props = {
  account: TestAccount;
};

/** One row in the Phase 1 test-account reference list (display only). */
function TestAccountCard({ account }: Props) {
  const { name, email, password, role } = account;

  return (
    <li className="flex items-center justify-between gap-3 px-3 py-2">
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-xs text-ink">{name}</span>
        <span className="block truncate font-(family-name:--font-geist-mono) text-[11px] text-txt-muted">
          {email} · {password}
        </span>
      </span>
      <span className="shrink-0 rounded-full bg-hover px-2 py-0.5 text-[11px] font-medium text-txt-muted">
        {role}
      </span>
    </li>
  );
}

export default TestAccountCard;
