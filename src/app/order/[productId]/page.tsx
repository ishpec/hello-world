import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import OrderForm from "./OrderForm";

export default async function OrderPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || !product.active) {
    notFound();
  }

  const user = await getCurrentUser();

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-10">
      <div className="mb-6 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="text-4xl">{product.imageEmoji}</div>
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">{product.name}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">{product.description}</p>
          <p className="mt-1 font-semibold text-orange-600">
            Rs. {product.price.toLocaleString("en-IN")} per cylinder
          </p>
        </div>
      </div>

      <OrderForm
        productId={product.id}
        price={product.price}
        defaults={{
          customerName: user?.name ?? "",
          phone: user?.phone ?? "",
          address: user?.address ?? "",
          city: user?.city ?? "",
        }}
      />
    </div>
  );
}
