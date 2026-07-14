const STEPS = [
  { status: "PENDING", label: "Order placed", icon: "📝" },
  { status: "CONFIRMED", label: "Confirmed", icon: "✅" },
  { status: "OUT_FOR_DELIVERY", label: "Out for delivery", icon: "🛵" },
  { status: "DELIVERED", label: "Delivered", icon: "🏠" },
] as const;

export default function StatusTimeline({ status }: { status: string }) {
  if (status === "CANCELLED") {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
        <span className="mr-2 text-lg">❌</span>
        This order has been cancelled.
      </div>
    );
  }

  const currentIndex = STEPS.findIndex((s) => s.status === status);

  return (
    <ol className="space-y-0">
      {STEPS.map((step, index) => {
        const done = index <= currentIndex;
        const isLast = index === STEPS.length - 1;
        return (
          <li key={step.status} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast && (
              <span
                className={`absolute left-4 top-8 h-full w-0.5 -translate-x-1/2 ${
                  index < currentIndex ? "bg-orange-500" : "bg-slate-200 dark:bg-slate-700"
                }`}
              />
            )}
            <span
              className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm ${
                done
                  ? "bg-orange-600 text-white"
                  : "bg-slate-200 text-slate-400 dark:bg-slate-700 dark:text-slate-500"
              }`}
            >
              {step.icon}
            </span>
            <div className="pt-1">
              <p
                className={`font-medium ${
                  done ? "text-slate-900 dark:text-white" : "text-slate-400 dark:text-slate-500"
                }`}
              >
                {step.label}
              </p>
              {index === currentIndex && (
                <p className="text-xs text-orange-600">Current status</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
