import type { Metadata } from "next";
import { LuMapPinned } from "react-icons/lu";
import LoginForm from "@/app/components/auth/LoginForm";
import TestAccountCard from "@/app/components/auth/TestAccountCard";
import { TEST_ACCOUNTS } from "@/lib/data/testAccounts";

export const metadata: Metadata = {
  title: "Sign in",
};

function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-100">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-md bg-ink text-white">
            <LuMapPinned className="size-4" aria-hidden />
          </span>
          <div className="leading-tight">
            <div className="text-[13px] font-semibold text-ink">
              Harbour Point Club
            </div>
            <div className="text-[11px] text-txt-faint">Staff attendance</div>
          </div>
        </div>

        <h1 className="mt-8 text-xl leading-7 font-semibold text-ink">
          Sign in
        </h1>
        <p className="mt-1 text-[13px] text-txt-muted">
          Use your work email and password.
        </p>

        <div className="mt-5 rounded-lg border border-line bg-surface p-5">
          <LoginForm />
        </div>

        <section
          className="mt-5 rounded-lg border border-dashed border-line"
          aria-labelledby="test-accounts-heading"
        >
          <h2
            id="test-accounts-heading"
            className="border-b border-dashed border-line px-3 py-2 text-[11px] font-medium tracking-[0.06em] text-txt-faint uppercase"
          >
            Phase 1 test accounts
          </h2>
          <ul className="divide-y divide-line-subtle">
            {TEST_ACCOUNTS.map((account) => (
              <TestAccountCard key={account.id} account={account} />
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}

export default LoginPage;
