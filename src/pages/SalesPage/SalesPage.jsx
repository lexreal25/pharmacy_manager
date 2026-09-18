import React from "react";
import sales from "../../assets/salesData";
import CustomizedTables from "../../components/Table";
import { medicationData } from "../../assets/medicine";
import Receipt from "../Receipt/Receipt";
import "./SalesPage.css";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import VisibilityIcon from "@mui/icons-material/Visibility";

export const SalesPage = () => {
  const TAX_RATE = 0.13;

  const [text, setText] = React.useState("ADD SALE");

  const [formData, setFormData] = React.useState({
    customername: "",
    itemname: "",
    quantitysold: "",
    price: "",
    discount: "",
    totalamount: "",
    description: "",
  });

  /* =========================================================
     CALCULATE SALE
     ========================================================= */

  const calculateTotal = (data) => {
    const quantity = Number(data.quantitysold) || 0;
    const price = Number(data.price) || 0;
    const discount = Number(data.discount) || 0;

    const subtotal = quantity * price;

    const tax = (subtotal - discount) * TAX_RATE;

    const total = subtotal - discount + tax;

    return {
      subtotal,
      tax,
      total: total > 0 ? total : 0,
    };
  };

  const { subtotal, tax, total } = calculateTotal(formData);

  /* =========================================================
     HANDLE INPUT
     ========================================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =========================================================
     SELECT SALE
     ========================================================= */

  const handleClick = (e, row) => {
    e.preventDefault();

    setText("UPDATE SALE");

    setFormData({
      customername: row.customername || "",
      itemname: row.itemname || "",
      quantitysold: row.quantitysold || "",
      price: row.price || "",
      discount: row.discount || "",
      totalamount: row.totalamount || "",
      description: row.description || "",
    });
  };

  /* =========================================================
     RESET
     ========================================================= */

  const resetForm = () => {
    setFormData({
      customername: "",
      itemname: "",
      quantitysold: "",
      price: "",
      discount: "",
      totalamount: "",
      description: "",
    });

    setText("ADD SALE");
  };

  /* =========================================================
     SUBMIT
     ========================================================= */

  const handleSubmit = (e) => {
    e.preventDefault();

    const saleData = {
      ...formData,
      subtotal,
      tax,
      totalamount: total,
    };

    console.log("Sale:", saleData);

    resetForm();
  };

  /* =========================================================
     VIEW RECEIPT
     ========================================================= */

  const [showReceipt, setShowReceipt] = React.useState(false);

  const handleReceipt = () => {
    setShowReceipt(true);
  };
  const currentSale = {
    ...formData,
    subtotal,
    tax,
    totalamount: total,
    receiptNumber: "SLS-2026-0001",
    paymentMethod: "Cash",
    cashier: "Admin",
  };

  if (showReceipt) {
  return (
    <Receipt
      sale={currentSale}
      onClose={() => setShowReceipt(false)}
    />
  );
}
  return (
    <div className="w-full min-h-[calc(100vh-60px)] bg-slate-50 p-6 overflow-y-auto">
      {/* =====================================================
          HEADER
      ===================================================== */}
      

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <PointOfSaleIcon />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Sales Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create sales, manage transactions and generate receipts.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:-translate-y-px"
        >
          <AddIcon fontSize="small" />
          New Sale
        </button>
      </div>

      {/* =====================================================
          SALES STATISTICS
      ===================================================== */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total Sales */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <AttachMoneyIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Total Sales</p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              GH₵ {sales.reduce((total, sale) => total + (Number(sale.amount) || 0), 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
            </p>
          </div>
        </div>

        {/* Transactions */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-green-600">
            <ReceiptLongIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Transactions</p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {sales.length}
            </p>
          </div>
        </div>

        {/* Items Sold */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
            <ShoppingCartIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Items Sold</p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {sales.reduce(
                (total, sale) => total + (Number(sale.quantity) || 0),
                0,
              )}
            </p>
          </div>
        </div>

        {/* Current Sale */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
            <PointOfSaleIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Current Sale</p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              GH₵ {total.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
        {/* ===================================================
            SALES FORM
        =================================================== */}

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {/* Form Header */}

          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <PointOfSaleIcon fontSize="small" />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                {text === "ADD SALE" ? "Create Sale" : "Update Sale"}
              </h2>

              <p className="mt-0.5 text-xs text-slate-500">
                {text === "ADD SALE"
                  ? "Record a new customer transaction."
                  : "Update the selected transaction."}
              </p>
            </div>
          </div>

          {/* Form */}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-5">
            {/* Customer */}

            <div>
              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Customer Information
              </h3>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="customername"
                  className="text-xs font-semibold text-slate-700"
                >
                  Customer Name
                </label>

                <input
                  id="customername"
                  type="text"
                  name="customername"
                  value={formData.customername}
                  onChange={handleChange}
                  placeholder="Enter customer name"
                  className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>

            {/* Product */}

            <div>
              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Product Information
              </h3>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="itemname"
                  className="text-xs font-semibold text-slate-700"
                >
                  Product
                </label>

                <select
                  id="itemname"
                  name="itemname"
                  value={formData.itemname}
                  onChange={handleChange}
                  required
                  className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="">Select Product</option>

                  {medicationData.map((item, index) => (
                    <option value={item.name} key={index}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quantity & Price */}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Quantity */}

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="quantitysold"
                  className="text-xs font-semibold text-slate-700"
                >
                  Quantity
                </label>

                <input
                  id="quantitysold"
                  type="number"
                  min="1"
                  name="quantitysold"
                  value={formData.quantitysold}
                  onChange={handleChange}
                  placeholder="0"
                  required
                  className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Price */}

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="price"
                  className="text-xs font-semibold text-slate-700"
                >
                  Unit Price
                </label>

                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">
                    GH₵
                  </span>

                  <input
                    id="price"
                    type="number"
                    min="0"
                    step="0.01"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    required
                    className="h-10 w-full rounded-lg border border-slate-300 pl-12 pr-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>
            </div>

            {/* Discount */}

            <div className="flex flex-col gap-2">
              <label
                htmlFor="discount"
                className="text-xs font-semibold text-slate-700"
              >
                Discount
              </label>

              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">
                  GH₵
                </span>

                <input
                  id="discount"
                  type="number"
                  min="0"
                  step="0.01"
                  name="discount"
                  value={formData.discount}
                  onChange={handleChange}
                  placeholder="0.00"
                  className="h-10 w-full rounded-lg border border-slate-300 pl-12 pr-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>

            {/* Description */}

            <div className="flex flex-col gap-2">
              <label
                htmlFor="description"
                className="text-xs font-semibold text-slate-700"
              >
                Description
              </label>

              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add a note about this sale..."
                rows="3"
                className="resize-y rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            {/* =================================================
                SALE SUMMARY
            ================================================= */}

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-600">
                Sale Summary
              </h3>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>

                  <span className="font-medium text-slate-800">
                    GH₵ {subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Discount</span>

                  <span className="font-medium text-red-600">
                    - GH₵ {(Number(formData.discount) || 0).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Tax (13%)</span>

                  <span className="font-medium text-slate-800">
                    GH₵ {tax.toFixed(2)}
                  </span>
                </div>

                <div className="my-2 border-t border-slate-200" />

                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">Total</span>

                  <span className="text-lg font-bold text-blue-600">
                    GH₵ {total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RestartAltIcon fontSize="small" />
                Cancel
              </button>

              {text === "UPDATE SALE" && (
                <button
                  type="button"
                  onClick={handleReceipt}
                  className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                >
                  <VisibilityIcon fontSize="small" />
                  Receipt
                </button>
              )}

              {text === "UPDATE SALE" && (
                <button
                  type="button"
                  onClick={() => {
                    console.log("Delete sale:", formData);
                    resetForm();
                  }}
                  className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <DeleteOutlineIcon fontSize="small" />
                  Delete
                </button>
              )}

              <button
                type="submit"
                className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                {text === "ADD SALE" ? (
                  <>
                    <AddIcon fontSize="small" />
                    Add Sale
                  </>
                ) : (
                  <>
                    <SaveIcon fontSize="small" />
                    Update Sale
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* ===================================================
            SALES TABLE
        =================================================== */}

        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex min-h-16 items-center justify-between gap-4 border-b border-slate-200 px-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Sales Transactions
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                View and manage recorded sales.
              </p>
            </div>

            <div className="whitespace-nowrap rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600">
              {sales.length} Sales
            </div>
          </div>

          <div className="w-full min-w-0 overflow-x-auto p-2">
            <CustomizedTables props={sales} selectedItem={handleClick} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default SalesPage;
