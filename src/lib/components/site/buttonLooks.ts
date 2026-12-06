export type ButtonLook = "primary" | "secondary" | "ghost";

export type ButtonSize = "small" | "large";

export const buttonBaseClasses =
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded whitespace-nowrap transition duration-75 " +
  "active:scale-[0.97] disabled:cursor-not-allowed disabled:active:scale-100";

export const buttonSizeClasses: Record<ButtonSize, string> = {
  small: "h-11 px-4 py-2 font-display text-sm font-semibold md:h-9",
  large: "h-12 px-6 py-3 font-display text-base font-semibold",
};

export const iconButtonSizeClasses: Record<ButtonSize, string> = {
  small: "h-11 w-11 font-display text-sm md:h-9 md:w-9",
  large: "h-12 w-12 font-display text-base",
};

export const buttonLookClasses: Record<ButtonLook, string> = {
  primary:
    "border border-action bg-action text-action-ink hover:brightness-110 " +
    "disabled:not-aria-busy:border-line disabled:not-aria-busy:bg-raised disabled:not-aria-busy:text-ink-faint disabled:hover:brightness-100",
  secondary:
    "border border-line-strong bg-surface text-ink hover:bg-raised disabled:text-ink-faint",
  ghost:
    "text-ink-muted hover:bg-raised hover:text-ink disabled:text-ink-faint",
};

export const destructiveClasses =
  "text-negative hover:border-negative hover:text-negative";
