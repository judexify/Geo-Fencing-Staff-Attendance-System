export type Role = "Employee" | "Manager" | "Admin";

export type TestAccount = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
};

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
