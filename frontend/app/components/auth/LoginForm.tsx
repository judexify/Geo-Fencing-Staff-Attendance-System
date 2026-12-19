"use client";

import { submitForm } from "@/app/actions/auth";
import type { FormState } from "@/types/auth";
import { useActionState } from "react";
import { LuLogIn } from "react-icons/lu";

const initialState: FormState = {
  message: "",
};

function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    submitForm,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-xs font-medium text-ink">
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="name@harbourpoint.ng"
          required
          defaultValue={state.data?.email}
          className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[13px] text-ink transition-colors placeholder:text-txt-faint hover:border-line-strong focus:border-ink focus:outline-none aria-invalid:border-absent"
        />
        {/* Field error */}
        {state.errors?.email && (
          <p id="email-error" className="text-xs text-absent">
            {state.errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-xs font-medium text-ink">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[13px] text-ink transition-colors placeholder:text-txt-faint hover:border-line-strong focus:border-ink focus:outline-none aria-invalid:border-absent"
        />
        {/* Field error */}
        {state.errors?.password && (
          <p id="password-error" className="text-xs text-absent">
            {state.errors.password}
          </p>
        )}
      </div>

      {state.message && (
        <p
          role="alert"
          className="rounded-md border border-absent/30 bg-absent-bg px-3 py-2 text-xs text-absent"
        >
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-md bg-ink px-4 text-[13px] font-medium text-white transition-colors hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-40"
      >
        <LuLogIn className="size-4" aria-hidden />
        {isPending ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}

export default LoginForm;
