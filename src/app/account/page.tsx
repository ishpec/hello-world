import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Order placed",
  CONFIRMED: "Confirmed",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/account");
  }

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10">
      <h1 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">My orders</h1>
      <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
        Welcome back, {user.name}.
      </p>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-slate-700">
          <p>You haven&apos;t placed any orders yet.</p>
          <Link href="/" className="mt-3 inline-block font-medium text-orange-600 hover:underline">
            Browse cylinders
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {orders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/track/${order.trackingCode}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-orange-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                    {order.trackingCode}
                  </p>
                  <p className="text-xs text-slate-500">
                    {order.items
                      .map((item) => `${item.product.name} x${item.quantity}`)
                      .join(", ")}
                  </p>
                  <p className="text-xs text-slate-400">
                    {new Date(order.createdAt).toLocaleString("en-US", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                  {STATUS_LABELS[order.status] ?? order.status}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
