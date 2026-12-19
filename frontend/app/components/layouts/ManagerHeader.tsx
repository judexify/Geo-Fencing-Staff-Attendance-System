"use client";

import { usePathname } from "next/navigation";
import { LuMapPin, LuMenu } from "react-icons/lu";
import { PLACEHOLDER } from "@/lib/data/placeholder";
import { findNavItem } from "./managerNav";

type Props = {
  onOpenNav: () => void;
};

function ManagerHeader({ onOpenNav }: Props) {
  const pathname = usePathname();
  const item = findNavItem(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-15 items-center gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur lg:px-8">
      <button
        type="button"
        onClick={onOpenNav}
        aria-label="Open navigation"
        aria-controls="manager-sidebar"
        className="inline-flex size-8 items-center justify-center rounded-md text-txt-muted transition-colors hover:bg-hover hover:text-ink lg:hidden"
      >
        <LuMenu className="size-4" aria-hidden />
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-base leading-tight font-semibold text-ink">
          {item?.title ?? "Manager"}
        </h1>
        {item?.subtitle && (
          <p className="truncate text-xs text-txt-muted">{item.subtitle}</p>
        )}
      </div>

      <MyAttendanceChip />

      <div className="hidden items-center gap-1.5 text-xs text-txt-muted xl:flex">
        <LuMapPin className="size-3.5" aria-hidden />
        {PLACEHOLDER.venue}
      </div>
    </header>
  );
}

/** The manager's own clock state. Display only for now; no clock action wired. */
function MyAttendanceChip() {
  const { since } = PLACEHOLDER.myShift;

  return (
    <div className="hidden items-center gap-3 rounded-full border border-line py-1 pr-1 pl-3 md:flex">
      <span className="flex items-center gap-1.5 text-xs text-txt-muted">
        <span className="inline-block size-1.5 rounded-full bg-off" />
        My attendance: On shift since
        <span className="font-(family-name:--font-geist-mono) text-ink tabular-nums">
          {since}
        </span>
      </span>
      <button
        type="button"
        className="inline-flex h-8 items-center justify-center rounded-md border border-line bg-surface px-3 text-[13px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-canvas"
      >
        Clock out
      </button>
    </div>
  );
}

export default ManagerHeader;
