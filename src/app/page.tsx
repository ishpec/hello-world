import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: { sizeKg: "asc" },
  });

  return (
    <div className="flex flex-1 flex-col">
      <section className="bg-gradient-to-b from-orange-600 to-orange-500 px-4 py-12 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">Gas cylinders delivered to your door</h1>
          <p className="mx-auto mt-3 max-w-xl text-orange-50">
            Order LPG gas online in a few taps and track your delivery live &mdash; anywhere in
            Nepal.
          </p>
          <Link
            href="/track"
            className="mt-5 inline-block rounded-full bg-white px-5 py-2.5 font-semibold text-orange-700 hover:bg-orange-50"
          >
            Already ordered? Track it
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">
        <h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">Choose a cylinder</h2>

        {products.length === 0 ? (
          <p className="text-slate-500">No products available right now. Please check back later.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="mb-3 text-4xl">{product.imageEmoji}</div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {product.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-bold text-orange-600">
                    Rs. {product.price.toLocaleString("en-IN")}
                  </span>
                  <Link
                    href={`/order/${product.id}`}
                    className="rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
                  >
                    Order now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
