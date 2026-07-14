"use client";

import { useActionState, useState } from "react";
import { placeOrderAction, type OrderFormState } from "@/app/actions/orders";

type Props = {
  productId: string;
  price: number;
  defaults: {
    customerName: string;
    phone: string;
    address: string;
    city: string;
  };
};

export default function OrderForm({ productId, price, defaults }: Props) {
  const [quantity, setQuantity] = useState(1);
  const boundAction = placeOrderAction.bind(null, productId);
  const [state, formAction, pending] = useActionState<OrderFormState, FormData>(
    boundAction,
    null
  );

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="customerName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Full name
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            defaultValue={defaults.customerName}
            required
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 dark:border-slate-600 dark:bg-slate-800"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Mobile number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            placeholder="98XXXXXXXX"
            defaultValue={defaults.phone}
            required
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 dark:border-slate-600 dark:bg-slate-800"
          />
        </div>
      </div>

      <div>
        <label htmlFor="address" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Delivery address
        </label>
        <input
          id="address"
          name="address"
          type="text"
          placeholder="Ward no., street, landmark"
          defaultValue={defaults.address}
          required
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 dark:border-slate-600 dark:bg-slate-800"
        />
      </div>

      <div>
        <label htmlFor="city" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          City
        </label>
        <input
          id="city"
          name="city"
          type="text"
          placeholder="Kathmandu"
          defaultValue={defaults.city}
          required
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 dark:border-slate-600 dark:bg-slate-800"
        />
      </div>

      <div>
        <label htmlFor="quantity" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Quantity
        </label>
        <div className="mt-1 flex w-fit items-center rounded-lg border border-slate-300 dark:border-slate-600">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-2 text-lg font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Decrease quantity"
          >
            &minus;
          </button>
          <input
            id="quantity"
            name="quantity"
            type="number"
            min={1}
            max={10}
            value={quantity}
            onChange={(e) => setQuantity(Math.min(10, Math.max(1, Number(e.target.value) || 1)))}
            className="w-14 border-x border-slate-300 bg-transparent py-2 text-center focus:outline-none dark:border-slate-600"
          />
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            className="px-3 py-2 text-lg font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="note" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Delivery note (optional)
        </label>
        <textarea
          id="note"
          name="note"
          rows={2}
          placeholder="e.g. call before arriving, gate code, etc."
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 dark:border-slate-600 dark:bg-slate-800"
        />
      </div>

      <div className="flex items-center justify-between rounded-lg bg-slate-100 px-4 py-3 dark:bg-slate-800">
        <span className="font-medium text-slate-700 dark:text-slate-300">Total</span>
        <span className="text-lg font-bold text-orange-600">
          Rs. {(price * quantity).toLocaleString("en-IN")}
        </span>
      </div>

      {state?.error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
      >
        {pending ? "Placing order..." : "Place order · Cash on delivery"}
      </button>
    </form>
  );
}
