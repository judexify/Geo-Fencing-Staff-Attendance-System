"use server";

import { TEST_ACCOUNTS } from "@/lib/data/testAccounts";
import { type FormState, type TestAccount } from "@/types/auth";
import { SignJWT } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function submitForm(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) throw new Error("JWT_SECRET is not set in .env.local");
  const secret = new TextEncoder().encode(jwtSecret);

  // const email = formData.get("email") as string;
  // const password = formData.get("password");
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  // WRONG: returns no field errors, so the messages under the inputs never show
  // if (!email || !password)
  //   return { data: { email }, message: "No Email or Password Found" };
  if (!email || !password) {
    return {
      data: { email },
      message: "Please provide email and password",
      errors: {
        email: email ? undefined : "Enter your email",
        password: password ? undefined : "Enter your password",
      },
    };
  }

  // loop through the test accounts and find the one the email is same
  const account: TestAccount | undefined = TEST_ACCOUNTS.find(
    (account) => account.email === email,
  );

  if (!account) {
    return {
      data: { email },
      message: "Invalid Email or Password",
    };
  }

  // validate the password
  if (account.password !== password) {
    return {
      data: { email },
      message: "Invalid Email or Password",
    };
  }

  const token = await new SignJWT({ role: account.role, id: account.id })
    .setProtectedHeader({
      alg: "HS256",
    })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret);

  const cookieStore = await cookies();

  cookieStore.set("session", token, {
    httpOnly: true, // JavaScript in the browser can't read it
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  if (account.role === "Manager") redirect("/manager/dashboard");
  if (account.role === "Employee") redirect("/employee/dashboard");
  if (account.role === "Admin") redirect("/admin/dashboard");

  return {
    data: { email },
    message: "Logged In Successfully",
  };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");

  redirect("/login");
}
