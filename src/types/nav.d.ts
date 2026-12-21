import type { LucideIcon } from "lucide-react/types";

export type Navigation = {
  label: string;
  icon: LucideIcon;
  children?: Navigation[];
};
