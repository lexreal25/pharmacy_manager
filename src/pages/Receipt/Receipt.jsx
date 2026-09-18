import React from "react";

import BusinessIcon from "@mui/icons-material/Business";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PrintIcon from "@mui/icons-material/Print";

const Receipt = ({ sale, onClose }) => {
  /*
    Temporary business information.

    Later these values should come from:
    Settings -> Business Profile
    or your MongoDB database.
  */

  const business = {
    name: "EMS",
    subtitle: "Easy Management System",
    slogan: "Everything your business needs, in one place.",
    address: "123 Business Street, Accra, Ghana",
    phone: "+233 50 123 4567",
    email: "info@ems.com",
  };

  /*
    Temporary receipt information.
    Later this should come from your backend.
  */

  const receipt = {
    number: sale?.receiptNumber || "SLS-2026-0001",
    date:
      sale?.date ||
      new Date().toLocaleDateString("en-CA"),
    time:
      sale?.time ||
      new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    cashier: sale?.cashier || "Admin",
    paymentMethod: sale?.paymentMethod || "Cash",
  };

  const quantity = Number(sale?.quantitysold) || 0;
  const price = Number(sale?.price) || 0;
  const discount = Number(sale?.discount) || 0;

  const subtotal =
    sale?.subtotal !== undefined
      ? Number(sale.subtotal)
      : quantity * price;

  const tax =
    sale?.tax !== undefined
      ? Number(sale.tax)
      : Math.max(subtotal - discount, 0) * 0.13;

  const total =
    sale?.totalamount !== undefined
      ? Number(sale.totalamount)
      : subtotal - discount + tax;


  const handlePrint = () => {
    window.print();
  };


  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">

      {/* =====================================================
          ACTION BAR
      ===================================================== */}

      <div className="mx-auto mb-5 flex w-full max-w-900 justify-end gap-2 print:hidden">

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Close
          </button>
        )}

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <PrintIcon fontSize="small" />
          Print Receipt
        </button>

      </div>


      {/* =====================================================
          RECEIPT
      ===================================================== */}

      <div
        id="sales-receipt"
        className="mx-auto w-full max-w-900 overflow-hidden bg-white shadow-lg print:max-w-none print:shadow-none"
      >

        {/* =================================================
            BUSINESS HEADER
        ================================================= */}

        <div className="px-8 pb-6 pt-8 sm:px-12">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

            {/* Business Logo */}

            <div className="flex items-center gap-4">

              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-2xl font-extrabold tracking-tight text-white shadow-md">
                EMS
              </div>

              <div>

                <h1 className="text-4xl font-extrabold tracking-tight text-blue-950">
                  EMS
                </h1>

                <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                  Easy Management System
                </p>

                <p className="mt-2 max-w-sm text-sm text-slate-500">
                  {business.slogan}
                </p>

              </div>

            </div>


            {/* Business Contact */}

            <div className="space-y-2 text-sm text-slate-600">

              <div className="flex items-center gap-2">
                <LocationOnIcon
                  fontSize="small"
                  className="text-blue-600"
                />
                <span>{business.address}</span>
              </div>

              <div className="flex items-center gap-2">
                <PhoneIcon
                  fontSize="small"
                  className="text-blue-600"
                />
                <span>{business.phone}</span>
              </div>

              <div className="flex items-center gap-2">
                <EmailIcon
                  fontSize="small"
                  className="text-blue-600"
                />
                <span>{business.email}</span>
              </div>

            </div>

          </div>


          <div className="mt-7 h-px bg-blue-100" />

        </div>


        {/* =================================================
            RECEIPT TITLE
        ================================================= */}

        <div className="px-8 text-center sm:px-12">

          <h2 className="text-3xl font-extrabold tracking-wide text-blue-950 sm:text-4xl">
            SALES RECEIPT
          </h2>

          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">
            Thank you for your business
          </p>

        </div>


        {/* =================================================
            RECEIPT INFORMATION
        ================================================= */}

        <div className="px-8 py-8 sm:px-12">

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

            {/* Left */}

            <div className="space-y-3">

              <ReceiptInfo
                label="Receipt No:"
                value={receipt.number}
              />

              <ReceiptInfo
                label="Date:"
                value={receipt.date}
              />

              <ReceiptInfo
                label="Time:"
                value={receipt.time}
              />

              <ReceiptInfo
                label="Cashier:"
                value={receipt.cashier}
              />

            </div>


            {/* Right */}

            <div className="space-y-3 border-l-0 border-blue-100 sm:border-l sm:pl-8">

              <ReceiptInfo
                label="Customer:"
                value={sale?.customername || "Walk-in Customer"}
              />

              <ReceiptInfo
                label="Payment:"
                value={receipt.paymentMethod}
              />

            </div>

          </div>

        </div>


        {/* =================================================
            ITEMS TABLE
        ================================================= */}

        <div className="px-8 sm:px-12">

          <div className="overflow-hidden rounded-lg border border-slate-200">

            {/* Table Header */}

            <div className="grid grid-cols-[40px_minmax(0,2fr)_80px_100px_100px] gap-2 bg-blue-50 px-4 py-4 text-xs font-bold uppercase tracking-wide text-blue-950">

              <span>#</span>

              <span>Item</span>

              <span className="text-right">
                Qty
              </span>

              <span className="text-right">
                Unit Price
              </span>

              <span className="text-right">
                Total
              </span>

            </div>


            {/* Item */}

            <div className="grid grid-cols-[40px_minmax(0,2fr)_80px_100px_100px] gap-2 border-t border-slate-200 px-4 py-5 text-sm text-slate-700">

              <span>
                1
              </span>

              <div>

                <p className="font-bold text-slate-900">
                  {sale?.itemname || "Product"}
                </p>

                {sale?.description && (
                  <p className="mt-1 text-xs text-slate-500">
                    {sale.description}
                  </p>
                )}

              </div>

              <span className="text-right">
                {quantity}
              </span>

              <span className="text-right">
                {price.toFixed(2)}
              </span>

              <span className="text-right font-semibold text-slate-900">
                {(quantity * price).toFixed(2)}
              </span>

            </div>

          </div>

        </div>


        {/* =================================================
            TOTALS
        ================================================= */}

        <div className="flex justify-end px-8 py-8 sm:px-12">

          <div className="w-full max-w-420 space-y-3">

            <div className="flex justify-between text-sm">

              <span className="text-slate-500">
                Subtotal
              </span>

              <span className="font-medium text-slate-800">
                GH₵ {subtotal.toFixed(2)}
              </span>

            </div>


            <div className="flex justify-between text-sm">

              <span className="text-slate-500">
                Discount
              </span>

              <span className="font-medium text-red-500">
                - GH₵ {discount.toFixed(2)}
              </span>

            </div>


            <div className="flex justify-between text-sm">

              <span className="text-slate-500">
                Tax (13%)
              </span>

              <span className="font-medium text-slate-800">
                GH₵ {tax.toFixed(2)}
              </span>

            </div>


            <div className="border-t border-blue-100 pt-3">

              <div className="flex items-center justify-between rounded-lg bg-blue-50 px-4 py-4">

                <span className="text-lg font-bold text-blue-950">
                  Total
                </span>

                <span className="text-xl font-extrabold text-blue-700">
                  GH₵ {total.toFixed(2)}
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* =================================================
            RECEIPT FOOTER
        ================================================= */}

        <div className="px-8 pb-8 sm:px-12">

          <div className="grid grid-cols-1 items-center gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2">

            {/* Verification */}

            <div className="flex items-center gap-4">

              <div className="flex h-24 w-24 items-center justify-center rounded-lg border-4 border-slate-800 bg-white text-center text-[9px] font-bold leading-tight text-slate-700">
                QR
                <br />
                VERIFY
              </div>

              <div>

                <p className="text-sm font-semibold text-slate-700">
                  Receipt Verification
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Scan to verify
                  <br />
                  this receipt
                </p>

              </div>

            </div>


            {/* Thank You */}

            <div className="text-center sm:text-right">

              <p className="font-serif text-3xl italic text-blue-600">
                Thank you!
              </p>

              <p className="mt-2 text-sm text-slate-500">
                We appreciate your business.
              </p>

              <div className="mt-4 flex items-center justify-center gap-3 sm:justify-end">

                <span className="h-px w-12 bg-blue-200" />

                <span className="text-blue-600">
                  ♥
                </span>

                <span className="h-px w-12 bg-blue-200" />

              </div>

            </div>

          </div>


          {/* =================================================
              FOOTER BRAND
          ================================================= */}

          <div className="mt-8 rounded-xl bg-blue-50 px-6 py-5 text-center">

            <div className="flex items-center justify-center gap-3">

              <BusinessIcon className="text-blue-600" />

              <span className="font-bold uppercase tracking-[0.2em] text-blue-800">
                EMS
              </span>

            </div>

            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
              Easy Management System
            </p>

            <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-slate-500">
              Simple • Smart • Efficient
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};


/* =========================================================
   RECEIPT INFO COMPONENT
   ========================================================= */

const ReceiptInfo = ({ label, value }) => {
  return (
    <div className="flex items-start gap-3 text-sm">

      <span className="min-w-100 font-bold text-blue-950">
        {label}
      </span>

      <span className="text-slate-600">
        {value}
      </span>

    </div>
  );
};

export default Receipt;