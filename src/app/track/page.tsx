import { redirect } from "next/navigation";

async function goToTracking(formData: FormData) {
  "use server";
  const code = String(formData.get("code") ?? "").trim().toUpperCase();
  if (code) {
    redirect(`/track/${encodeURIComponent(code)}`);
  }
}

export default function TrackEntryPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-4 py-12">
      <h1 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">Track your order</h1>
      <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
        Enter the tracking code you received when you placed your order (e.g. NG-AB12C).
      </p>
      <form action={goToTracking} className="space-y-4">
        <input
          name="code"
          type="text"
          placeholder="NG-AB12C"
          required
          className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base uppercase focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 dark:border-slate-600 dark:bg-slate-800"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-orange-600 px-4 py-2.5 font-semibold text-white transition hover:bg-orange-700"
        >
          Track order
        </button>
      </form>
    </div>
  );
}
