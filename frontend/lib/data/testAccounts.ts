import type { TestAccount } from "@/types/auth";

// Phase 1: simulated authentication with predefined test accounts.
// Plain-text passwords are for local testing only.
export const TEST_ACCOUNTS: TestAccount[] = [
  {
    id: "e01",
    name: "Chiamaka Eze",
    email: "chiamaka.eze@harbourpoint.ng",
    password: "employee123",
    role: "Employee",
    position: "Employee",
  },
  {
    id: "m01",
    name: "Femi Adeyemi",
    email: "femi.adeyemi@harbourpoint.ng",
    password: "manager123",
    role: "Manager",
    position: "Manager",
  },
  {
    id: "a01",
    name: "Ngozi Okonkwo",
    email: "ngozi.okonkwo@harbourpoint.ng",
    password: "admin123",
    role: "Admin",
    position: "Admin",
  },
];
