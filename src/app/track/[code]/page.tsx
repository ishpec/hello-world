import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import StatusTimeline from "@/components/StatusTimeline";

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Order placed",
  CONFIRMED: "Confirmed",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export default async function TrackOrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ placed?: string }>;
}) {
  const { code } = await params;
  const { placed } = await searchParams;

  const order = await prisma.order.findUnique({
    where: { trackingCode: code.toUpperCase() },
    include: {
      items: { include: { product: true } },
      statusEvents: { orderBy: { createdAt: "asc" } },
    },
  });

  if (!order) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-10">
      {placed === "1" && (
        <div className="mb-6 rounded-xl bg-green-50 px-4 py-3 text-green-800 dark:bg-green-950 dark:text-green-300">
          🎉 Order placed! Save this tracking code:{" "}
          <span className="font-mono font-bold">{order.trackingCode}</span>
        </div>
      )}

      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Tracking code</p>
          <p className="font-mono text-xl font-bold text-slate-900 dark:text-white">
            {order.trackingCode}
          </p>
        </div>
        <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-300">
          {STATUS_LABELS[order.status] ?? order.status}
        </span>
      </div>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <StatusTimeline status={order.status} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 font-semibold text-slate-900 dark:text-white">Order details</h2>
        <dl className="space-y-2 text-sm">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-400">
                {item.product.imageEmoji} {item.product.name} &times; {item.quantity}
              </dt>
              <dd className="font-medium text-slate-900 dark:text-white">
                Rs. {(item.price * item.quantity).toLocaleString("en-IN")}
              </dd>
            </div>
          ))}
          <div className="flex justify-between border-t border-slate-200 pt-2 font-semibold dark:border-slate-800">
            <dt>Total</dt>
            <dd>Rs. {order.totalAmount.toLocaleString("en-IN")}</dd>
          </div>
          <div className="flex justify-between pt-2">
            <dt className="text-slate-600 dark:text-slate-400">Deliver to</dt>
            <dd className="text-right font-medium text-slate-900 dark:text-white">
              {order.customerName}
              <br />
              {order.address}, {order.city}
              <br />
              {order.phone}
            </dd>
          </div>
          {order.note && (
            <div className="flex justify-between pt-2">
              <dt className="text-slate-600 dark:text-slate-400">Note</dt>
              <dd className="text-right text-slate-900 dark:text-white">{order.note}</dd>
            </div>
          )}
        </dl>
      </div>

      <Link
        href="/track"
        className="mt-6 inline-block text-sm font-medium text-orange-600 hover:underline"
      >
        Track another order
      </Link>
    </div>
  );
}
