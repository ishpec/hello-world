import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import OrderStatusSelect from "@/components/OrderStatusSelect";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/admin");
  }
  if (user.role !== "ADMIN") {
    redirect("/");
  }

  const orders = await prisma.order.findMany({
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  const pendingCount = orders.filter((o) => o.status === "PENDING").length;
  const activeCount = orders.filter(
    (o) => o.status === "CONFIRMED" || o.status === "OUT_FOR_DELIVERY"
  ).length;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">Admin dashboard</h1>
      <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
        {orders.length} total orders &middot; {pendingCount} pending &middot; {activeCount} in
        progress
      </p>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800">
            <tr>
              <th className="px-4 py-3">Tracking</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Placed</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                <td className="px-4 py-3 font-mono font-medium text-slate-900 dark:text-white">
                  {order.trackingCode}
                </td>
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-900 dark:text-white">{order.customerName}</div>
                  <div className="text-xs text-slate-500">{order.phone}</div>
                  <div className="text-xs text-slate-500">
                    {order.address}, {order.city}
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  {order.items
                    .map((item) => `${item.product.name} x${item.quantity}`)
                    .join(", ")}
                </td>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                  Rs. {order.totalAmount.toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3 text-xs text-slate-500">
                  {new Date(order.createdAt).toLocaleString("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </td>
                <td className="px-4 py-3">
                  <OrderStatusSelect orderId={order.id} status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <p className="px-4 py-8 text-center text-slate-500">No orders yet.</p>
        )}
      </div>
    </div>
  );
}
