"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { OrderStatus } from "@/generated/prisma/enums";

const VALID_STATUSES = Object.values(OrderStatus);

export async function updateOrderStatusAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Forbidden");
  }

  const orderId = String(formData.get("orderId") ?? "");
  const status = String(formData.get("status") ?? "") as OrderStatus;

  if (!orderId || !VALID_STATUSES.includes(status)) {
    throw new Error("Invalid request");
  }

  const order = await prisma.order.update({
    where: { id: orderId },
    data: {
      status,
      statusEvents: {
        create: { status },
      },
    },
  });

  revalidatePath("/admin");
  revalidatePath(`/track/${order.trackingCode}`);
  revalidatePath("/account");
}
