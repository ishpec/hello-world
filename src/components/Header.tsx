import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logoutAction } from "@/app/actions/auth";

export default async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <span className="text-xl">🔥</span>
          <span>Nepal Gas Delivery</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/track" className="text-slate-600 hover:text-orange-600 dark:text-slate-300">
            Track order
          </Link>

          {user?.role === "ADMIN" && (
            <Link href="/admin" className="text-slate-600 hover:text-orange-600 dark:text-slate-300">
              Admin
            </Link>
          )}

          {user ? (
            <>
              <Link href="/account" className="text-slate-600 hover:text-orange-600 dark:text-slate-300">
                My orders
              </Link>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="rounded-full border border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Log out
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-orange-600 px-3 py-1.5 text-white hover:bg-orange-700"
            >
              Log in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
