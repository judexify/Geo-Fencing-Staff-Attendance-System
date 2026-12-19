import type { IconType } from "react-icons";

export type ManagerNavItem = {
  href: string;
  label: string;
  icon: IconType;
  /** Shown in the header for this route */
  title: string;
  subtitle: string;
};
