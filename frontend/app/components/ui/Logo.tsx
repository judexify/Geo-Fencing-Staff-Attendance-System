import { LuMapPinned } from "react-icons/lu";

function Logo() {
  return (
    <div className="flex h-15 items-center gap-2.5 border-b border-line px-5">
      <span className="flex size-7 items-center justify-center rounded-md bg-ink text-white">
        <LuMapPinned className="size-4" aria-hidden />
      </span>
      <div className="leading-tight">
        <div className="text-[13px] font-semibold text-ink">Harbour Point</div>
        <div className="text-[11px] text-txt-faint">Staff attendance</div>
      </div>
    </div>
  );
}

export default Logo;
