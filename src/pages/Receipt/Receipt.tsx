// @ts-expect-error CSS is handled by the application's bundler.
import "./Receipt.css"

export interface ReceiptSale {
  receiptNumber?: string;
  date?: string;
  customername: string;
  itemname: string;
  quantitysold: number;
  price: number;
  subtotal: number;
  discount: number;
  tax: number;
  totalamount: number;
  paymentMethod?: string;
  cashier?: string;
}

interface ReceiptProps {
  sale: ReceiptSale;
  onClose: () => void;
}

const money = (amount: number) =>
  new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
  }).format(amount);

export default function Receipt({ sale, onClose }: ReceiptProps) {
  const saved = Boolean(sale.receiptNumber);

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-8">
      <div className="no-print mx-auto mb-4 flex max-w-[760px] justify-end gap-3">
        <button
          onClick={onClose}
          className="rounded-lg border bg-white px-4 py-2"
        >
          Close
        </button>

        <button
          onClick={() => window.print()}
          className="rounded-lg bg-slate-900 px-4 py-2 text-white"
        >
          Print receipt
        </button>
      </div>

      <article
        id="sales-receipt"
        className="mx-auto max-w-[760px] rounded-xl bg-white p-6 shadow-md sm:p-10"
      >
        <header className="flex items-start justify-between gap-4 border-b pb-6">
          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900 text-lg font-bold text-white">
              EMS
            </div>
            <h1 className="text-xl font-bold tracking-tight">
              EASY MANAGEMENT SYSTEM
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Everything your business needs, in one place.
            </p>
          </div>

          <div className="text-right text-sm text-slate-600">
            <p>123 Business Street, Accra, Ghana</p>
            <p>+233 50 123 4567</p>
            <p>info@ems.com</p>
          </div>
        </header>

        <section className="py-6 text-center">
          <h2 className="text-2xl font-extrabold tracking-widest">
            SALES RECEIPT
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Thank you for your business
          </p>

          {!saved && (
            <p className="mt-3 rounded-md bg-amber-50 p-2 text-sm text-amber-800">
              Preview only — this sale has not been saved.
            </p>
          )}
        </section>

        <section className="grid grid-cols-2 gap-4 border-y py-5 text-sm">
          <div>
            <p className="text-slate-500">Receipt number</p>
            <p className="font-semibold">
              {sale.receiptNumber ?? "Not assigned"}
            </p>
          </div>
          <div>
            <p className="text-slate-500">Customer</p>
            <p className="font-semibold">
              {sale.customername || "Walk-in Customer"}
            </p>
          </div>
          <div>
            <p className="text-slate-500">Date</p>
            <p className="font-semibold">
              {sale.date
                ? new Date(sale.date).toLocaleDateString()
                : "Not provided"}
            </p>
          </div>
          <div>
            <p className="text-slate-500">Payment method</p>
            <p className="font-semibold">
              {sale.paymentMethod || "Not specified"}
            </p>
          </div>
          <div>
            <p className="text-slate-500">Cashier</p>
            <p className="font-semibold">
              {sale.cashier || "Not specified"}
            </p>
          </div>
        </section>

        <div className="overflow-x-auto py-6">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b bg-slate-50 text-slate-600">
                <th className="px-3 py-3">Item</th>
                <th className="px-3 py-3 text-right">Qty</th>
                <th className="px-3 py-3 text-right">Unit price</th>
                <th className="px-3 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="px-3 py-4 font-medium">
                  {sale.itemname}
                </td>
                <td className="px-3 py-4 text-right">
                  {sale.quantitysold}
                </td>
                <td className="px-3 py-4 text-right">
                  {money(sale.price)}
                </td>
                <td className="px-3 py-4 text-right font-medium">
                  {money(sale.subtotal)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <section className="ml-auto max-w-sm space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-slate-600">Subtotal</span>
            <span>{money(sale.subtotal)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-600">Discount</span>
            <span>− {money(sale.discount)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-600">Tax (13%)</span>
            <span>{money(sale.tax)}</span>
          </div>
          <div className="flex justify-between gap-4 rounded-lg bg-slate-900 p-4 text-base font-bold text-white">
            <span>Total</span>
            <span>{money(sale.totalamount)}</span>
          </div>
        </section>

        <footer className="mt-10 border-t pt-6 text-center">
          <p className="font-semibold">Thank you for choosing EMS!</p>
          <p className="mt-2 text-xs tracking-widest text-slate-500">
            SIMPLE • SMART • EFFICIENT
          </p>
        </footer>
      </article>
    </div>
  );
}
