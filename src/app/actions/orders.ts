"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export type OrderFormState = {
  error?: string;
} | null;

const PHONE_REGEX = /^9\d{9}$/;

function generateTrackingCode() {
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `NG-${random}`;
}

async function createOrderWithUniqueCode(data: {
  customerName: string;
  phone: string;
  address: string;
  city: string;
  note: string | null;
  totalAmount: number;
  userId: string | null;
  productId: string;
  quantity: number;
  price: number;
}) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const trackingCode = generateTrackingCode();
    try {
      return await prisma.order.create({
        data: {
          trackingCode,
          status: "PENDING",
          customerName: data.customerName,
          phone: data.phone,
          address: data.address,
          city: data.city,
          note: data.note,
          totalAmount: data.totalAmount,
          userId: data.userId,
          items: {
            create: {
              productId: data.productId,
              quantity: data.quantity,
              price: data.price,
            },
          },
          statusEvents: {
            create: {
              status: "PENDING",
              note: "Order placed",
            },
          },
        },
      });
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === "P2002" && attempt < 4) continue;
      throw err;
    }
  }
  throw new Error("Could not generate a unique tracking code");
}

export async function placeOrderAction(
  productId: string,
  _prevState: OrderFormState,
  formData: FormData
): Promise<OrderFormState> {
  const customerName = String(formData.get("customerName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();
  const quantity = Number(formData.get("quantity") ?? 1);

  if (!customerName || customerName.length < 2) {
    return { error: "Please enter your full name." };
  }
  if (!PHONE_REGEX.test(phone)) {
    return { error: "Enter a valid 10-digit Nepal mobile number (starts with 9)." };
  }
  if (!address) {
    return { error: "Please enter your delivery address." };
  }
  if (!city) {
    return { error: "Please enter your city." };
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return { error: "Quantity must be between 1 and 10." };
  }

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || !product.active) {
    return { error: "This product is not available." };
  }

  const user = await getCurrentUser();
  const totalAmount = product.price * quantity;

  const order = await createOrderWithUniqueCode({
    customerName,
    phone,
    address,
    city,
    note: note || null,
    totalAmount,
    userId: user?.id ?? null,
    productId: product.id,
    quantity,
    price: product.price,
  });

  redirect(`/track/${order.trackingCode}?placed=1`);
}
