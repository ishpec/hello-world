import LoginForm from "./LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-4 py-12">
      <h1 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">Welcome back</h1>
      <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
        Log in to order gas and track your delivery.
      </p>
      <LoginForm next={next ?? "/"} />
    </div>
  );
}
