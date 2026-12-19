import type { ManagerNavItem } from "@/types/navigation";
import {
  LuCalendarClock,
  LuCalendarDays,
  LuFileText,
  LuLayoutDashboard,
  LuMapPin,
  LuUsers,
} from "react-icons/lu";

export const MANAGER_NAV: ManagerNavItem[] = [
  {
    href: "/manager/dashboard",
    label: "Overview",
    icon: LuLayoutDashboard,
    title: "Overview",
    subtitle: "Today at Harbour Point Club",
  },
  {
    href: "/manager/attendance",
    label: "Attendance",
    icon: LuCalendarDays,
    title: "Attendance",
    subtitle: "Who came in, who was late, who is missing",
  },
  {
    href: "/manager/employees",
    label: "Employees",
    icon: LuUsers,
    title: "Employees",
    subtitle: "Staff directory and accounts",
  },
  {
    href: "/manager/shifts",
    label: "Shifts",
    icon: LuCalendarClock,
    title: "Shifts",
    subtitle: "Shift types and the weekly roster",
  },
  {
    href: "/manager/leaves",
    label: "Emergency leave",
    icon: LuFileText,
    title: "Emergency leave",
    subtitle: "Review requests from staff",
  },
  {
    href: "/manager/geofence",
    label: "Geofence",
    icon: LuMapPin,
    title: "Geofence",
    subtitle: "Clock-in area for Harbour Point Club",
  },
];

export function findNavItem(pathname: string) {
  return MANAGER_NAV.find(
    (item) => pathname === item.href || pathname.startsWith(item.href + "/"),
  );
}
