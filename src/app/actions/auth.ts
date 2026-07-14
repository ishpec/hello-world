"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword } from "@/lib/auth";
import { createSession, deleteSession } from "@/lib/session";

export type AuthFormState = {
  error?: string;
} | null;

const PHONE_REGEX = /^9\d{9}$/;

export async function signupAction(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const address = String(formData.get("address") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const next = String(formData.get("next") ?? "/");

  if (!name || name.length < 2) {
    return { error: "Please enter your full name." };
  }
  if (!PHONE_REGEX.test(phone)) {
    return { error: "Enter a valid 10-digit Nepal mobile number (starts with 9)." };
  }
  if (password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  const existing = await prisma.user.findUnique({ where: { phone } });
  if (existing) {
    return { error: "An account with this phone number already exists." };
  }

  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({
    data: { name, phone, passwordHash, address, city, role: "CUSTOMER" },
  });

  await createSession(user.id, user.role);
  redirect(next || "/");
}

export async function loginAction(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const phone = String(formData.get("phone") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/");

  const user = await prisma.user.findUnique({ where: { phone } });
  if (!user) {
    return { error: "Invalid phone number or password." };
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return { error: "Invalid phone number or password." };
  }

  await createSession(user.id, user.role);
  redirect(next || (user.role === "ADMIN" ? "/admin" : "/"));
}

export async function logoutAction() {
  await deleteSession();
  redirect("/login");
}
