import React, { useMemo, useState } from "react";

import SalesChart from "../../components/SalesChart";
import { ExpenesesReport } from "../../components/BarChart";
import CustomizedTables from "../../components/Table";
import salesData from "../../assets/salesData";

import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import DownloadIcon from "@mui/icons-material/Download";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AssessmentIcon from "@mui/icons-material/Assessment";
import StarIcon from "@mui/icons-material/Star";

export const Report = () => {
  const [range, setRange] = useState("monthly");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // =========================================================
  // REPORT DATA
  // =========================================================

  const reportData = useMemo(() => {
    const totalSales = salesData.reduce(
      (total, sale) => total + (Number(sale.totalamount) || 0),
      0,
    );

    const totalItems = salesData.reduce(
      (total, sale) => total + (Number(sale.quantitysold) || 0),
      0,
    );

    const transactionCount = salesData.length;

    /*
      Temporary expense value.

      Replace this with your Expenses collection/API
      when the backend is connected.
    */
    const totalExpenses = 4980;

    const netProfit = totalSales - totalExpenses;

    // Find top-selling product
    const productSales = {};

    salesData.forEach((sale) => {
      const product = sale.itemname || "Unknown Product";

      productSales[product] =
        (productSales[product] || 0) + (Number(sale.quantitysold) || 0);
    });

    const topSellingItem =
      Object.entries(productSales).sort((a, b) => b[1] - a[1])[0]?.[0] ||
      "No sales";

    return {
      totalSales,
      totalExpenses,
      netProfit,
      totalItems,
      transactionCount,
      topSellingItem,
    };
  }, []);

  // =========================================================
  // INVENTORY SUMMARY
  // =========================================================

  const inventorySummary = [
    {
      status: "Out of Stock",
      value: 5,
      icon: RemoveShoppingCartIcon,
      bg: "bg-red-100",
      text: "text-red-600",
    },
    {
      status: "Low Stock",
      value: 10,
      icon: WarningAmberIcon,
      bg: "bg-orange-100",
      text: "text-orange-600",
    },
    {
      status: "Expired Products",
      value: 2,
      icon: EventBusyIcon,
      bg: "bg-purple-100",
      text: "text-purple-600",
    },
  ];

  // =========================================================
  // EXPORT
  // =========================================================

  const handleExportPDF = () => {
    window.print();
  };

  // =========================================================
  // CURRENCY
  // =========================================================

  const formatCurrency = (value) => {
    return `GH₵ ${Number(value).toLocaleString("en-GH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className="w-full min-h-[calc(100vh-60px)] bg-slate-50 p-6 overflow-y-auto">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <AssessmentIcon />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Reports & Analytics
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Monitor business performance, sales and inventory activity.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleExportPDF}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-px hover:bg-blue-700 print:hidden cursor-pointer"
        >
          <DownloadIcon fontSize="small" />
          Export Report
        </button>
      </div>

      {/* =====================================================
          KPI CARDS
      ===================================================== */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* TOTAL SALES */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <AttachMoneyIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Total Sales</p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {formatCurrency(reportData.totalSales)}
            </p>
          </div>
        </div>

        {/* EXPENSES */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-100 text-red-600">
            <TrendingUpIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Total Expenses</p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {formatCurrency(reportData.totalExpenses)}
            </p>
          </div>
        </div>

        {/* NET PROFIT */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-green-600">
            <TrendingUpIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Net Profit</p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {formatCurrency(reportData.netProfit)}
            </p>
          </div>
        </div>

        {/* TRANSACTIONS */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
            <ShoppingCartIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Transactions</p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {reportData.transactionCount}
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          FILTERS
      ===================================================== */}

      <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <CalendarMonthIcon fontSize="small" className="text-blue-600" />

          <h2 className="text-sm font-bold text-slate-900">Report Filters</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {/* START DATE */}

          <div className="flex flex-col gap-2">
            <label
              htmlFor="startDate"
              className="text-xs font-semibold text-slate-700"
            >
              Start Date
            </label>

            <input
              id="startDate"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          {/* END DATE */}

          <div className="flex flex-col gap-2">
            <label
              htmlFor="endDate"
              className="text-xs font-semibold text-slate-700"
            >
              End Date
            </label>

            <input
              id="endDate"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          {/* RANGE */}

          <div className="flex flex-col gap-2">
            <label
              htmlFor="range"
              className="text-xs font-semibold text-slate-700"
            >
              Report Period
            </label>

            <select
              id="range"
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          {/* FILTER STATUS */}

          <div className="flex items-end">
            <div className="flex h-10 w-full items-center rounded-lg bg-slate-50 px-3 text-xs text-slate-500">
              <span className="mr-2 h-2 w-2 rounded-full bg-green-500" />
              Showing {range} report
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          SALES / EXPENSE CHARTS
      ===================================================== */}

      <div className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* SALES */}

        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <TrendingUpIcon fontSize="small" />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                Sales Overview
              </h2>

              <p className="mt-0.5 text-xs text-slate-500">
                Track your sales performance over time.
              </p>
            </div>
          </div>

          <div className="h-320px p-4">
            <SalesChart />
          </div>
        </section>

        {/* EXPENSES */}

        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
              <TrendingUpIcon fontSize="small" />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                Expenses Overview
              </h2>

              <p className="mt-0.5 text-xs text-slate-500">
                Monitor your business expenses.
              </p>
            </div>
          </div>

          <div className="h-320px p-4">
            <ExpenesesReport />
          </div>
        </section>
      </div>

      {/* =====================================================
          BUSINESS INSIGHTS
      ===================================================== */}

      <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* INVENTORY HEALTH */}

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Inventory Health
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Current inventory status.
              </p>
            </div>

            <Inventory2Icon className="text-blue-600" />
          </div>

          <div className="space-y-3">
            {inventorySummary.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.status}
                  className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.bg} ${item.text}`}
                    >
                      <Icon fontSize="small" />
                    </div>

                    <span className="text-sm font-medium text-slate-700">
                      {item.status}
                    </span>
                  </div>

                  <span className="text-lg font-bold text-slate-900">
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* TOP SELLING */}

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Top Selling Product
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Best-performing product.
              </p>
            </div>

            <StarIcon className="text-orange-500" />
          </div>

          <div className="rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 p-5">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
              <Inventory2Icon />
            </div>

            <p className="text-xs font-medium text-slate-500">Best Seller</p>

            <h3 className="mt-1 text-xl font-bold text-slate-900">
              {reportData.topSellingItem}
            </h3>

            <p className="mt-2 text-xs text-slate-500">
              Based on quantity sold.
            </p>
          </div>
        </section>

        {/* SALES ACTIVITY */}

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Sales Activity
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Current sales activity.
              </p>
            </div>

            <ShoppingCartIcon className="text-green-600" />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Items Sold</span>

              <span className="font-bold text-slate-900">
                {reportData.totalItems}
              </span>
            </div>

            <div className="h-px bg-slate-100" />

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Transactions</span>

              <span className="font-bold text-slate-900">
                {reportData.transactionCount}
              </span>
            </div>

            <div className="h-px bg-slate-100" />

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Average Sale</span>

              <span className="font-bold text-blue-600">
                {formatCurrency(
                  reportData.transactionCount
                    ? reportData.totalSales / reportData.transactionCount
                    : 0,
                )}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* =====================================================
          RECENT SALES
      ===================================================== */}

      <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex min-h-16 items-center justify-between gap-4 border-b border-slate-200 px-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Recent Sales Activity
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Review your latest customer transactions.
            </p>
          </div>

          <div className="whitespace-nowrap rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600">
            {salesData.length} Transactions
          </div>
        </div>

        <div className="w-full min-w-0 overflow-x-auto p-2">
          <CustomizedTables props={salesData} />
        </div>
      </section>
    </div>
  );
};

export default Report;
