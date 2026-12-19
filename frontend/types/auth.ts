export type Role = "Employee" | "Manager" | "Admin";

export type TestAccount = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  position: string;
};

// What the UI is allowed to know about the signed-in user.
// No password and no email: this object is sent to the browser.
export type SessionUser = Pick<TestAccount, "name" | "role" | "position">;

export type FormState = {
  message: string;
  errors?: {
    email?: string;
    password?: string;
  };
  data?: {
    email: string;
  };
};
