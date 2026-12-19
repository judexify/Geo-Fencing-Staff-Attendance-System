import ManagerShell from "@/app/components/layouts/ManagerShell";
import { ReactNode } from "react";

function ManagerLayout({ children }: { children: ReactNode }) {
  return <ManagerShell>{children}</ManagerShell>;
}

export default ManagerLayout;
