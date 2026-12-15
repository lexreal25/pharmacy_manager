import React from "react";
import "./Dashboard.css";

import SalesChart from "../../components/SalesChart";
import { ExpenesesReport } from "../../components/BarChart";
import CustomizedTables from "../../components/Table";

import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import StarIcon from "@mui/icons-material/Star";

import { getInventoryApi } from "../../api/inventoryApi";
import { getSalesApi } from "../../api/salesApi";

const formatMoney = (value) =>
  `${Number(value || 0).toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const Dashboard = () => {
  const [salesData, setSalesData] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [stockData, setStockData] = React.useState([]);

  const fetchStockData = async () => {
    const stock = await getInventoryApi();
    setStockData(stock);
  };

  const fetchSalesData = async () => {
    try {
      setIsLoading(true);
      // Call the API function to fetch sales data
      const data = await getSalesApi();
      setSalesData(data);
    } catch (error) {
      console.error("Error fetching sales data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    fetchSalesData();
    fetchStockData();
  }, []);

  //SALES DATA FOR THE TABLE
  const sales = salesData?.map((row, index) => {
    const items = Array.isArray(row.items) ? row.items : [];
    return {
      salesID: `EMS-${String(index + 1).padStart(4, "0")}`,
      receipt_Number: row.receiptNumber ?? "-",
      attendant: row.user?.firstname ?? "Unknown",
      item: items
        .map(
          (item) => item.productId?.item ?? item.itemname ?? "Unknow Product",
        )
        .join(", "),
      quantity: items.map((item) => item.quantity ?? 0).join(", "),
      discount: Number(row.discount ?? 0),
      subtotal: Number(row.subtotal ?? 0),
      total_amount: Number(row.totalamount ?? row.totalAmount ?? 0),
      paymentMethod: row.paymentMethod ?? "—",
      customer: row.customer ?? "Walk-in customer",
      createdAt: row.createdAt
        ? new Date(row.createdAt).toLocaleDateString()
        : "—",
      updatedAt: row.updatedAt
        ? new Date(row.updatedAt).toLocaleDateString()
        : "—",
    };
  });

  const outOfStockCount = stockData.filter((item) => {
    const quantity = Number(item.quantity ?? 0);
    return quantity <= 0;
  }).length;

  const lowStockCount = stockData.filter((item) => {
    const quantity = Number(item.quantity ?? 0);
    return quantity > 0 && quantity <= 5;
  }).length;

  const expiredProductsCount = stockData.filter((item) => {
    const expiryDate = new Date(item.expiryDate);
    const currentDate = new Date();
    return expiryDate <= currentDate;
  }).length;

  const inventorySummary = [
    {
      status: "Out of Stock",
      value: outOfStockCount,
      icon: <RemoveShoppingCartIcon />,
    },
    {
      status: "Low Stock",
      value: lowStockCount,
      icon: <WarningAmberIcon />,
    },
    {
      status: "Expired Products",
      value: expiredProductsCount || 0,
      icon: <Inventory2Icon />,
    },
    {
      status: "Top Selling",
      value: "Paracetamol",
      icon: <StarIcon />,
    },
  ];

  const totalSales = salesData.reduce(
    (sum, sales) =>
      sum + Number(sales.totalamount ?? sales.totalAmount ?? sales.amount ?? 0),
    0,
  );

  const summaryCards = [
    {
      title: "Total Sales",
      value: totalSales,
      change: "+12.5%",
      description: "vs last month",
      icon: <AttachMoneyIcon />,
      type: "sales",
    },
    {
      title: "Total Expenses",
      value: 4980,
      change: "+5.2%",
      description: "vs last month",
      icon: <ReceiptLongIcon />,
      type: "expenses",
    },
    {
      title: "Net Profit",
      value: `${totalSales - 4980}`,
      change: "+18.4%",
      description: "vs last month",
      icon: <TrendingUpIcon />,
      type: "profit",
    },
    {
      title: "Total Orders",
      value: sales.length,
      change: "+8.7%",
      description: "vs last month",
      icon: <ShoppingCartIcon />,
      type: "orders",
    },
  ];

  return (
    <div className="dashboard-container">
      {/* =========================
          DASHBOARD HEADER
      ========================== */}
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening with your business today.</p>
        </div>

        <div className="dashboard-date">
          <span>Overview</span>
          <strong>Current Month</strong>
        </div>
      </div>

      {/* =========================
          KPI SUMMARY
      ========================== */}
      <div className="dashboard-summary">
        {summaryCards.map((card, index) => (
          <div className={`dashboard-summary-card ${card.type}`} key={index}>
            <div className="summary-card-top">
              <div className="summary-icon">{card.icon}</div>

              <span className="summary-change">{card.change}</span>
            </div>

            <div className="summary-content">
              <span className="summary-title">{card.title}</span>

              <h2>
                {card.title !== "Total Orders"
                  ? `GH₵ ${formatMoney(card.value)}`
                  : card.value}
              </h2>

              <span className="summary-description">{card.description}</span>
            </div>
          </div>
        ))}
      </div>

      {/* =========================
          INVENTORY SUMMARY
      ========================== */}
      <section className="dashboard-section">
        <div className="section-header">
          <div>
            <h2>Inventory Overview</h2>
            <p>Quick overview of your inventory status.</p>
          </div>

          <button className="view-all-btn">View Inventory</button>
        </div>

        <div className="inventory-summary-list">
          {inventorySummary.map((item, index) => (
            <div
              key={index}
              className="inventory-summary-item"
              data-status={item.status}
            >
              <div className="inventory-icon">{item.icon}</div>

              <div className="inventory-content">
                <span>{item.status}</span>
                <strong>{item.value}</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================
          CHARTS
      ========================== */}
      <div className="dashboard-charts">
        <section className="chart-card">
          <div className="section-header">
            <div>
              <h2>Sales Overview</h2>
              <p>Sales performance over time.</p>
            </div>

            <select className="chart-select">
              <option>Monthly</option>
              <option>Weekly</option>
              <option>Yearly</option>
            </select>
          </div>

          <div className="chart-container">
            <SalesChart props={sales} />
          </div>
        </section>

        <section className="chart-card">
          <div className="section-header">
            <div>
              <h2>Expenses Overview</h2>
              <p>Track your business expenses.</p>
            </div>

            <select className="chart-select">
              <option>Monthly</option>
              <option>Weekly</option>
              <option>Yearly</option>
            </select>
          </div>

          <div className="chart-container">
            <ExpenesesReport />
          </div>
        </section>
      </div>

      {/* =========================
          RECENT SALES
      ========================== */}
      {isLoading ? (
        <div className="loading">Loading...</div>
      ) : (
        <section className="recent-section">
          <div className="section-header">
            <div>
              <h2>Recent Sales Activity</h2>
              <p>Monitor your latest sales transactions.</p>
            </div>

            <button className="view-all-btn">View All Sales</button>
          </div>

          <div className="sales-table-wrapper">
            <CustomizedTables props={sales} />
          </div>
        </section>
      )}
    </div>
  );
};

export default Dashboard;
