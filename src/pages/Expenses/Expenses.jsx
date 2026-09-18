import React, { useMemo, useState } from "react";
import CustomizedTables from "../../components/Table";

import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CategoryIcon from "@mui/icons-material/Category";
import PaymentsIcon from "@mui/icons-material/Payments";
import DescriptionIcon from "@mui/icons-material/Description";

const Expenses = () => {
  const [text, setText] = useState("ADD EXPENSE");

  const [expenses, setExpenses] = useState([]);

  const [formData, setFormData] = useState({
    expenseName: "",
    category: "",
    amount: "",
    paymentMethod: "",
    expenseDate: "",
    description: "",
  });

  // =========================================================
  // HANDLE INPUT
  // =========================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // SELECT EXPENSE
  // =========================================================

  const handleClick = (e, row) => {
    e.preventDefault();

    setText("UPDATE EXPENSE");

    setFormData({
      expenseName: row.expenseName || "",
      category: row.category || "",
      amount: row.amount || "",
      paymentMethod: row.paymentMethod || "",
      expenseDate: row.expenseDate || "",
      description: row.description || "",
    });
  };

  // =========================================================
  // RESET FORM
  // =========================================================

  const resetForm = () => {
    setText("ADD EXPENSE");

    setFormData({
      expenseName: "",
      category: "",
      amount: "",
      paymentMethod: "",
      expenseDate: "",
      description: "",
    });
  };

  // =========================================================
  // SUBMIT FORM
  // =========================================================

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.expenseName ||
      !formData.category ||
      !formData.amount ||
      !formData.expenseDate
    ) {
      alert("Please complete all required fields.");
      return;
    }

    const newExpense = {
      ...formData,
      amount: Number(formData.amount),
    };

    if (text === "ADD EXPENSE") {
      setExpenses((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...newExpense,
        },
      ]);

      console.log("Expense added:", newExpense);
    } else {
      setExpenses((prev) =>
        prev.map((expense) =>
          expense.id === formData.id
            ? {
                ...expense,
                ...newExpense,
              }
            : expense
        )
      );

      console.log("Expense updated:", newExpense);
    }

    resetForm();
  };

  // =========================================================
  // DELETE EXPENSE
  // =========================================================

  const handleDelete = () => {
    if (!formData.id) {
      alert("Select an expense before deleting.");
      return;
    }

    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== formData.id)
    );

    console.log("Expense deleted:", formData);

    resetForm();
  };

  // =========================================================
  // STATISTICS
  // =========================================================

  const totalExpenses = useMemo(() => {
    return expenses.reduce(
      (total, expense) => total + (Number(expense.amount) || 0),
      0
    );
  }, [expenses]);

  const totalTransactions = expenses.length;

  const totalCategories = new Set(
    expenses.map((expense) => expense.category).filter(Boolean)
  ).size;

  const averageExpense =
    totalTransactions > 0
      ? totalExpenses / totalTransactions
      : 0;

  const formatCurrency = (value) => {
    return `GH₵ ${Number(value).toLocaleString("en-GH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className="min-h-[calc(100vh-60px)] w-full overflow-y-auto bg-slate-50 p-6">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
            <ReceiptLongIcon />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Expense Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Track business expenses, payments and financial activity.
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={resetForm}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-px hover:bg-blue-700"
        >
          <AddIcon fontSize="small" />
          Add Expense
        </button>

      </div>


      {/* =====================================================
          STATISTICS
      ===================================================== */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* Total Expenses */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-100 text-red-600">
            <AttachMoneyIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Total Expenses
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {formatCurrency(totalExpenses)}
            </p>
          </div>

        </div>


        {/* Transactions */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <ReceiptLongIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Transactions
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {totalTransactions}
            </p>
          </div>

        </div>


        {/* Categories */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
            <CategoryIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Categories
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {totalCategories}
            </p>
          </div>

        </div>


        {/* Average Expense */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
            <TrendingUpIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Average Expense
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {formatCurrency(averageExpense)}
            </p>
          </div>

        </div>

      </div>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">


        {/* ===================================================
            EXPENSE FORM
        =================================================== */}

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* Form Header */}

          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <ReceiptLongIcon fontSize="small" />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                {text === "ADD EXPENSE"
                  ? "Add Expense"
                  : "Update Expense"}
              </h2>

              <p className="mt-0.5 text-xs text-slate-500">
                {text === "ADD EXPENSE"
                  ? "Record a new business expense."
                  : "Update the selected expense."}
              </p>
            </div>

          </div>


          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 p-5"
          >

            {/* Expense Information */}

            <div>

              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Expense Information
              </h3>


              {/* Expense Name */}

              <div className="mb-4 flex flex-col gap-2">

                <label
                  htmlFor="expenseName"
                  className="text-xs font-semibold text-slate-700"
                >
                  Expense Name
                </label>

                <input
                  id="expenseName"
                  type="text"
                  name="expenseName"
                  value={formData.expenseName}
                  onChange={handleChange}
                  placeholder="e.g. Office supplies"
                  required
                  className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />

              </div>


              {/* Category */}

              <div className="mb-4 flex flex-col gap-2">

                <label
                  htmlFor="category"
                  className="text-xs font-semibold text-slate-700"
                >
                  Category
                </label>

                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="">Select Category</option>
                  <option value="Rent">Rent</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Salaries">Salaries</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Inventory">Inventory</option>
                  <option value="Office Supplies">
                    Office Supplies
                  </option>
                  <option value="Marketing">Marketing</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Other">Other</option>
                </select>

              </div>


              {/* Amount */}

              <div className="flex flex-col gap-2">

                <label
                  htmlFor="amount"
                  className="text-xs font-semibold text-slate-700"
                >
                  Amount
                </label>

                <div className="relative">

                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">
                    GH₵
                  </span>

                  <input
                    id="amount"
                    type="number"
                    name="amount"
                    min="0"
                    step="0.01"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="0.00"
                    required
                    className="h-10 w-full rounded-lg border border-slate-300 pl-12 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                </div>

              </div>

            </div>


            {/* Payment Details */}

            <div>

              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Payment Details
              </h3>


              {/* Payment Method */}

              <div className="mb-4 flex flex-col gap-2">

                <label
                  htmlFor="paymentMethod"
                  className="text-xs font-semibold text-slate-700"
                >
                  Payment Method
                </label>

                <div className="relative">

                  <PaymentsIcon
                    fontSize="small"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  >
                    <option value="">Select Payment Method</option>
                    <option value="Cash">Cash</option>
                    <option value="Mobile Money">Mobile Money</option>
                    <option value="Bank Transfer">
                      Bank Transfer
                    </option>
                    <option value="Card">Card</option>
                    <option value="Credit">Credit</option>
                  </select>

                </div>

              </div>


              {/* Expense Date */}

              <div className="flex flex-col gap-2">

                <label
                  htmlFor="expenseDate"
                  className="text-xs font-semibold text-slate-700"
                >
                  Expense Date
                </label>

                <div className="relative">

                  <CalendarMonthIcon
                    fontSize="small"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="expenseDate"
                    type="date"
                    name="expenseDate"
                    value={formData.expenseDate}
                    onChange={handleChange}
                    required
                    className="h-10 w-full rounded-lg border border-slate-300 px-10 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                </div>

              </div>

            </div>


            {/* Description */}

            <div>

              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Additional Information
              </h3>

              <div className="flex flex-col gap-2">

                <label
                  htmlFor="description"
                  className="text-xs font-semibold text-slate-700"
                >
                  Description
                </label>

                <div className="relative">

                  <DescriptionIcon
                    fontSize="small"
                    className="pointer-events-none absolute left-3 top-3 text-slate-400"
                  />

                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Add a note about this expense..."
                    rows="3"
                    className="w-full resize-y rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                </div>

              </div>

            </div>


            {/* Actions */}

            <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-4">

              <button
                type="button"
                onClick={resetForm}
                className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RestartAltIcon fontSize="small" />
                Cancel
              </button>


              {text === "UPDATE EXPENSE" && (
                <button
                  type="button"
                  onClick={handleDelete}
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
                {text === "ADD EXPENSE" ? (
                  <>
                    <AddIcon fontSize="small" />
                    Add Expense
                  </>
                ) : (
                  <>
                    <SaveIcon fontSize="small" />
                    Update Expense
                  </>
                )}
              </button>

            </div>

          </form>

        </section>


        {/* ===================================================
            EXPENSE TABLE
        =================================================== */}

        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}

          <div className="flex min-h-16 items-center justify-between gap-4 border-b border-slate-200 px-5">

            <div>

              <h2 className="text-base font-bold text-slate-900">
                Expense List
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                View and manage recorded business expenses.
              </p>

            </div>

            <div className="whitespace-nowrap rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600">
              {expenses.length} Expenses
            </div>

          </div>


          {/* Table */}

          <div className="w-full min-w-0 overflow-x-auto p-2">

            {expenses.length > 0 ? (
              <CustomizedTables
                props={expenses}
                selectedItem={handleClick}
              />
            ) : (
              <div className="flex min-h-250px items-center justify-center text-sm text-slate-400">
                No expenses recorded yet.
              </div>
            )}

          </div>

        </section>

      </div>

    </div>
  );
};

export default Expenses;