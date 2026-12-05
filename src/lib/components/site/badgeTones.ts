export type BadgeTone =
  | "positive"
  | "warning"
  | "negative"
  | "progress"
  | "notStarted"
  | "neutral";

export const badgeToneClasses: Record<BadgeTone, string> = {
  positive: "bg-positive-ground text-positive",
  warning: "bg-caution-ground text-caution",
  negative: "bg-negative-ground text-negative",
  progress: "bg-information-ground text-information",
  notStarted: "bg-etch/10 text-etch",
  neutral: "bg-carriage-raised text-chalk-subtle",
};
