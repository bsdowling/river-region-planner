"use client";

import { cn } from "@/lib/utils";

type OptionTileProps = {
  selected?: boolean;
  title: string;
  description?: string;
  onClick: () => void;
  className?: string;
};

export function OptionTile({
  selected,
  title,
  description,
  onClick,
  className,
}: OptionTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group w-full rounded-2xl border px-4 py-4 text-left transition-all duration-300",
        "hover:-translate-y-0.5 hover:border-[var(--river)]/40 hover:shadow-[0_12px_40px_-24px_rgba(20,53,44,0.45)]",
        selected
          ? "border-[var(--pine)] bg-[var(--pine)] text-[var(--mist)] shadow-[0_16px_40px_-20px_rgba(20,53,44,0.55)]"
          : "border-[var(--line)] bg-white/70 text-[var(--ink)] backdrop-blur-sm",
        className,
      )}
    >
      <div className="font-[family-name:var(--font-display)] text-lg tracking-tight">
        {title}
      </div>
      {description ? (
        <p
          className={cn(
            "mt-1 text-sm leading-relaxed",
            selected ? "text-[var(--mist)]/80" : "text-[var(--muted-ink)]",
          )}
        >
          {description}
        </p>
      ) : null}
    </button>
  );
}
