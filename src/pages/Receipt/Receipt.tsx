// @ts-ignore CSS side-effect imports are not declared in this project.
import "./Receipt.css";
interface ReceiptItem {
  inventoryId?: string;
  productId?:
    | {
        _id?: string;
        item?: string;
      }
    | string;
  item?: string;
  itemname?: string;
  quantity?: number;
  price?: number;
  total?: number;
  totalAmount?: number;
}

export interface ReceiptSale {
  receiptNumber?: string;
  date?: string;
  customer?: string;
  customername?: string;
  items?: {
    productId?: { item?: string };
    item?: string;
    itemname?: string;
    quantity: number;
    price: number;
    total?: number;
  }[];
  itemname?: string;
  quantity?: number;
  price?: number;
  subtotal: number;
  discount: number;
  tax: number;
  totalamount: number;
  paymentMethod?: string;
  cashier?: string;
  createdAt?: string;
  user?: { firstName?: string };
}
interface ReceiptProps {
  sale: ReceiptSale;
  onClose: () => void;
}

const toNumber = (value: unknown): number => {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
};

const money = (amount: unknown) =>
  new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(toNumber(amount));

export default function Receipt({ sale, onClose }: ReceiptProps) {
  const saved = Boolean(sale.receiptNumber);

  const items: ReceiptItem[] = sale.items?.length
    ? sale.items
    : [
        {
          itemname: sale.itemname ?? "Unknown Product",
          quantity: sale.quantity ?? 0,
          price: sale.price ?? 0,
          total: toNumber(sale.quantity) * toNumber(sale.price),
        },
      ];

  const customer = sale.customer ?? sale.customername ?? "Walk-in Customer";

  const cashier =
    typeof sale.user === "object" && sale.user !== null
      ? [sale.user.firstName].filter(Boolean).join(" ") || "Not specified"
      : (sale.cashier ??
        (typeof sale.user === "string" ? sale.user : "Not specified"));

  const receiptDate = sale.date ?? sale.createdAt;

  const subtotal = toNumber(sale.subtotal);
  const discount = toNumber(sale.discount);
  const tax = toNumber(sale.tax);
  const total = toNumber(sale.totalamount);

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-8">
      <div className="no-print mx-auto mb-4 flex max-w-190 justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border bg-white px-4 py-2 cursor-pointer"
        >
          Close
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg bg-slate-900 px-4 py-2 text-white"
        >
          Print receipt
        </button>
      </div>

      <article
        id="sales-receipt"
        className="mx-auto max-w-190 rounded-xl bg-white p-6 shadow-md sm:p-10"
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
            <p className="break-all font-semibold">
              {sale.receiptNumber ?? "Not assigned"}
            </p>
          </div>

          <div>
            <p className="text-slate-500">Customer</p>
            <p className="font-semibold">{customer}</p>
          </div>

          <div>
            <p className="text-slate-500">Date</p>
            <p className="font-semibold">
              {receiptDate && !Number.isNaN(Date.parse(receiptDate))
                ? new Date(receiptDate).toLocaleString()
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
            <p className="font-semibold">{cashier}</p>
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
              {(
                sale.items ?? [
                  {
                    itemname: sale.itemname,
                    quantity: sale.quantity ?? 0,
                    price: sale.price ?? 0,
                    total: sale.subtotal,
                  },
                ]
              ).map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="px-3 py-4 font-medium">
                    {item.productId?.item ??
                      item.item ??
                      item.itemname ??
                      "Unknown"}
                  </td>
                  <td className="px-3 py-4 text-right">{item.quantity}</td>
                  <td className="px-3 py-4 text-right">{money(item.price)}</td>
                  <td className="px-3 py-4 text-right">
                    {money(item.total ?? item.quantity * item.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="ml-auto max-w-sm space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-slate-600">Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-slate-600">Discount</span>
            <span>− {money(discount)}</span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-slate-600">Tax (21%)</span>
            <span>{money(tax)}</span>
          </div>

          <div className="flex justify-between gap-4 rounded-lg bg-slate-900 p-4 text-base font-bold text-white">
            <span>Total</span>
            <span>{money(total)}</span>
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
