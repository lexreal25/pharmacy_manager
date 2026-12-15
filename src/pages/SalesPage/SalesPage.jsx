import React, { useCallback, useEffect, useMemo, useState } from "react";
import CustomizedTables from "../../components/Table";
import Receipt from "../Receipt/Receipt";
import { getInventoryApi } from "../../api/inventoryApi";
import { createSalesApi, getSalesApi } from "../../api/salesApi";

import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

import "./SalesPage.css";
import { getCustomerByContact } from "../../api/customersApi";

const TAX_RATE = 0.21;

const roundMoney = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

const formatMoney = (value) =>
  `GH₵ ${Number(value || 0).toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const getInventoryRecords = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.data)) return response.data.data;
  return [];
};

const getSavedSale = (response) =>
  response?.data?.data ?? response?.data ?? response;

export const Sales = () => {
  const [stock, setStock] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [customerName, setCustomerName] = useState("");
  // const [selectedCustomer, setSelectedCustomer] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [customerLoading, setCustomerLoading] = useState(false);

  const [description, setDescription] = useState("");
  const [discount, setDiscount] = useState("0");

  const [selectedInventoryId, setSelectedInventoryId] = useState("");
  const [quantityToAdd, setQuantityToAdd] = useState(1);
  const [cart, setCart] = useState([]);

  const [inventoryLoading, setInventoryLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [inventoryError, setInventoryError] = useState("");
  const [saleError, setSaleError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [, setIsSearching] = useState(false);

  const [showReceipt, setShowReceipt] = useState(false);
  const [currentSale, setCurrentSale] = useState(null);

  //..........FETCH INVENTORY......................//

  const loadInventory = useCallback(async () => {
    try {
      setInventoryLoading(true);
      setInventoryError("");

      const response = await getInventoryApi();
      setStock(getInventoryRecords(response));
    } catch (error) {
      setInventoryError(
        error instanceof Error ? error.message : "Unable to load inventory.",
      );
    } finally {
      setInventoryLoading(false);
    }
  }, []);

  //....FETCH SALES DATA.......//
  const loadSales = useCallback(async () => {
    try {
      setIsSearching(true);

      const response = await getSalesApi();
      const sales = getInventoryRecords(response);

      setTransactions(sales);
      return sales;
    } catch (error) {
      setSaleError(
        error instanceof Error ? error.message : "Unable to load sales.",
      );
      return [];
    } finally {
      setIsSearching(false);
    }
  }, []);

  //...... FETCH CUSTOMERS DATA .... //
  const loadCustomers = useCallback(async (customerContact) => {
    if (!customerContact || customerContact.trim() === "") {
      alert("Please enter a valid customer contact number.");
      return null;
    }
    try {
      setCustomerLoading(true);
      const response = await getCustomerByContact(customerContact.trim());
      setCustomerName(response.data.name);
    } catch (error) {
      console.log(error);
      alert(error.message + " " + "please add customer before proceeding.");
    } finally {
      setCustomerLoading(false);
    }
  }, []);

  const handleSearchCustomer = async () => {
    try {
      await loadCustomers(customerContact.trim());
    } catch (error) {
     console.log(error)
    } finally {
      setCustomerLoading(false);
    }
  };

  const salesTableData = transactions?.map((row, index) => {
    const items = Array.isArray(row.items) ? row.items : [];
    return {
      salesID: `EMS-${String(index + 1).padStart(4, "0")}`,
      receipt_Number: row.receiptNumber ?? "—",
      attendant: row.user?.firstName ?? "Unknown",
      item: items
        .map(
          (item) => item.productId?.item ?? item.itemname ?? "Unknown product",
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
      Identifier: row._id,
    };
  });

  useEffect(() => {
    loadInventory();
    loadSales();
  }, [loadInventory, loadSales]);

  const selectedInventory = stock.find(
    (item) => item._id === selectedInventoryId,
  );

  const subtotal = useMemo(
    () =>
      roundMoney(
        cart.reduce((sum, item) => sum + item.quantity * item.price, 0),
      ),
    [cart],
  );

  const discountAmount = Number(discount);
  const discountValid =
    Number.isFinite(discountAmount) &&
    discountAmount >= 0 &&
    discountAmount <= subtotal;

  const validDiscount = discountValid ? roundMoney(discountAmount) : 0;

  const taxableAmount = roundMoney(subtotal - validDiscount);
  const tax = roundMoney(taxableAmount * TAX_RATE);
  const total = roundMoney(taxableAmount + tax);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const availableProducts = stock.filter((item) => {
    if (Number(item.quantity) <= 0) return false;

    if (!item.expiryDate) return true;

    const expiryTime = new Date(item.expiryDate).getTime();

    return Number.isFinite(expiryTime) && expiryTime > Date.now();
  });

  const addToCart = () => {
    setSaleError("");
    setSuccessMessage("");

    if (!selectedInventory) {
      setSaleError("Please select a product.");
      return;
    }

    if (!Number.isInteger(Number(quantityToAdd)) || Number(quantityToAdd) < 1) {
      setSaleError("Quantity must be a positive whole number.");
      return;
    }

    const expiryTime = selectedInventory.expiryDate
      ? new Date(selectedInventory.expiryDate).getTime()
      : null;

    if (expiryTime !== null && expiryTime <= Date.now()) {
      setSaleError("This product has expired.");
      return;
    }

    const existing = cart.find(
      (item) => item.inventoryId === selectedInventory._id,
    );

    const requestedQuantity = (existing?.quantity ?? 0) + Number(quantityToAdd);

    if (requestedQuantity > Number(selectedInventory.quantity)) {
      setSaleError(
        `Only ${selectedInventory.quantity} units are available for ${selectedInventory.productId?.item}.`,
      );
      return;
    }

    setCart((previous) => {
      const found = previous.find(
        (item) => item.inventoryId === selectedInventory._id,
      );

      if (found) {
        return previous.map((item) =>
          item.inventoryId === selectedInventory._id
            ? { ...item, quantity: requestedQuantity }
            : item,
        );
      }

      return [
        ...previous,
        {
          inventoryId: selectedInventory._id,
          productId: selectedInventory.productId?._id,
          itemname: selectedInventory.productId?.item ?? "Product",
          quantity: Number(quantityToAdd),
          price: Number(selectedInventory.price),
        },
      ];
    });

    setSelectedInventoryId("");
    setQuantityToAdd(1);
  };

  const updateCartQuantity = (inventoryId, value) => {
    setSaleError("");

    const quantity = Number(value);

    if (!Number.isInteger(quantity) || quantity < 1) {
      setSaleError("Quantity must be at least 1.");
      return;
    }

    const inventory = stock.find((item) => item._id === inventoryId);

    if (!inventory || quantity > Number(inventory.quantity)) {
      setSaleError("Quantity exceeds available inventory.");
      return;
    }

    setCart((previous) =>
      previous.map((item) =>
        item.inventoryId === inventoryId ? { ...item, quantity } : item,
      ),
    );
  };

  const removeFromCart = (inventoryId) => {
    setCart((previous) =>
      previous.filter((item) => item.inventoryId !== inventoryId),
    );
    setSaleError("");
  };

  const resetForm = () => {
    setCustomerName("");
    setDescription("");
    setDiscount("0");
    setSelectedInventoryId("");
    setQuantityToAdd(1);
    setCart([]);
    // setSelectedSale(null);
    setSaleError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaleError("");
    setSuccessMessage("");

    if (!customerName.trim()) {
      setSaleError("Please enter the customer name.");
      return;
    }

    if (cart.length === 0) {
      setSaleError("Add at least one product to the sale.");
      return;
    }

    if (!discountValid) {
      setSaleError("Discount must be between zero and the subtotal.");
      return;
    }

    setSaving(true);

    try {
      const saleRequest = {
        customer: customerName.trim(),
        items: cart.map((item) => ({
          inventoryId: item.inventoryId,
          productId: item.productId,
          quantity: item.quantity,
        })),
        discount: validDiscount,
        paymentMethod: "Cash",
      };

      // The backend must calculate authoritative prices and totals.
      const response = await createSalesApi(saleRequest);
      const savedSale = getSavedSale(response);
      await loadSales();

      // if (!savedSale || !savedSale._id) {
      //   throw new Error(
      //     "The API did not return a saved sale. Check your API response format.",
      //   );
      // }

      // .... RECEIPT .... //
      const receiptSale = {
        ...savedSale,

        customername:
          savedSale.customerName ?? savedSale.customer ?? customerName.trim(),

        items: (savedSale.items ?? []).map((item) => ({
          ...item,

          itemname:
            item.productId?.item ?? item.itemname ?? item.item ?? "Product",

          quantity: Number(item.quantity ?? 0),
          price: Number(item.price ?? 0),

          // Your backend schema uses `total` for each sale item.
          totalAmount: Number(
            item.total ??
              item.totalAmount ??
              Number(item.quantity ?? 0) * Number(item.price ?? 0),
          ),
        })),

        subtotal: Number(savedSale.subtotal ?? subtotal),
        discount: Number(savedSale.discount ?? validDiscount),

        tax: Number(savedSale.tax ?? savedSale.tax_value ?? tax),

        totalamount: Number(
          savedSale.totalamount ?? savedSale.totalAmount ?? total,
        ),

        paymentMethod: savedSale.paymentMethod ?? "Cash",

        cashier:
          typeof savedSale.user === "object" && savedSale.user !== null
            ? (savedSale.user.firstName ?? "Current User")
            : (savedSale.user ?? "Current User"),

        receiptNumber: savedSale.receiptNumber,

        date: savedSale.createdAt ?? new Date().toISOString(),
      };

      setCurrentSale(receiptSale);
      setShowReceipt(true);
      resetForm();
    } catch (error) {
      setSaleError(
        error instanceof Error ? error.message : "Unable to save sale.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSelectTransaction = (event, row) => {
    event?.preventDefault?.();

    const salesId = row?._id ?? row?.Identifier;

    if (!salesId) return;

    // Find the original sale, not the simplified table row.

    const savedSale = transactions.find(
      (sale) => String(sale._id) === String(salesId),
    );
    if (!savedSale) {
      setSaleError("Unable to find the selected sale.");
      return;
    }

    const receiptSale = {
      ...savedSale,

      customername: savedSale.customer ?? "Walk-in Customer",

      items: (savedSale.items ?? []).map((item) => ({
        ...item,
        itemname:
          item.productId?.item ??
          item.item ??
          item.itemname ??
          "Unknown Product",

        quantity: Number(item.quantity ?? 0),
        price: Number(item.price ?? 0),

        totalamount: Number(
          item.total ??
            item.totalamount ??
            Number(item.quantity ?? 0) * Number(item.price ?? 0),
        ),
      })),

      subtotal: Number(savedSale.subtotal ?? 0),
      discount: Number(savedSale.discount ?? 0),
      tax: Number(savedSale.tax ?? savedSale.tax_value ?? 0),
      totalamount: Number(savedSale.totalamount ?? savedSale.totalAmount ?? 0),

      paymentMethod: savedSale.paymentMethod ?? "Cash",

      cashier:
        typeof savedSale.user === "object" && savedSale.user !== null
          ? `${savedSale.user.firstName.toUpperCase() ?? ""} `.trim()
          : "Current User",

      receiptNumber: row.salesID,
      date: savedSale.createdAt ?? new Date().toISOString(),
    };

    setCurrentSale(receiptSale);
    setShowReceipt(true);
  };

  const handleReceipt = () => {
    if (!currentSale) {
      setSaleError("Save a sale before generating its official receipt.");
      return;
    }

    setShowReceipt(true);
  };

  if (showReceipt && currentSale) {
    return <Receipt sale={currentSale} onClose={() => setShowReceipt(false)} />;
  }

  return (
    <div className="min-h-[calc(100vh-60px)] w-full overflow-y-auto bg-slate-50 p-4 sm:p-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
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
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          <AddIcon fontSize="small" />
          New Sale
        </button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<AttachMoneyIcon />}
          label="Total Sales"
          value={formatMoney(
            transactions.reduce(
              (sum, sale) =>
                sum +
                Number(
                  sale.totalamount ?? sale.totalAmount ?? sale.amount ?? 0,
                ),
              0,
            ),
          )}
          color="blue"
        />
        <StatCard
          icon={<ReceiptLongIcon />}
          label="Transactions"
          value={transactions.length}
          color="green"
        />
        <StatCard
          icon={<ShoppingCartIcon />}
          label="Items in Cart"
          value={totalItems}
          color="purple"
        />
        <StatCard
          icon={<PointOfSaleIcon />}
          label="Current Sale"
          value={formatMoney(total)}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(340px,420px)_minmax(0,1fr)]">
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <PointOfSaleIcon fontSize="small" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Create Sale
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Add multiple products to one transaction.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-5">
            <div className="flex gap-2">
              <input
                id="customerContact"
                type="tel"
                value={customerContact}
                onChange={(event) => {
                  setCustomerContact(event.target.value);
                  setCustomerName("");
            
                }}
                placeholder="Enter customer phone number"
                className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
              />

              <button
                type="button"
                onClick={handleSearchCustomer}
                disabled={customerLoading || !customerContact.trim()}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {customerLoading ? "Searching..." : "Search"}
              </button>
            </div>
            {/* Display the selected customer name if available */}
            <div>
              <label
                htmlFor="customerName"
                className="mb-2 block text-xs font-semibold text-slate-700"
              >
                Customer Name
              </label>

              <input
                id="customerName"
                type="text"
                value={customerName}
                readOnly
                placeholder="Customer name will appear here"
                className="h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm"
              />
            </div>
            <div>
              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Add Products
              </h3>

              {inventoryError && (
                <p role="alert" className="mb-3 text-sm text-red-600">
                  {inventoryError}
                </p>
              )}

              <div className="flex flex-col gap-3">
                <label
                  htmlFor="inventoryProduct"
                  className="text-xs font-semibold text-slate-700"
                >
                  Product
                </label>

                <select
                  id="inventoryProduct"
                  value={selectedInventoryId}
                  onChange={(event) =>
                    setSelectedInventoryId(event.target.value)
                  }
                  disabled={inventoryLoading}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
                >
                  <option value="">
                    {inventoryLoading
                      ? "Loading inventory..."
                      : "Select product"}
                  </option>

                  {availableProducts.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.productId?.item ?? "Unnamed product"} —{" "}
                      {formatMoney(item.price)} ({item.quantity} in stock)
                    </option>
                  ))}
                </select>

                {selectedInventory && (
                  <p className="text-xs text-slate-500">
                    Unit price: {formatMoney(selectedInventory.price)} ·
                    Available: {selectedInventory.quantity}
                  </p>
                )}

                <div className="grid grid-cols-[1fr_auto] gap-3">
                  <div>
                    <label
                      htmlFor="quantityToAdd"
                      className="mb-2 block text-xs font-semibold text-slate-700"
                    >
                      Quantity
                    </label>
                    <input
                      id="quantityToAdd"
                      type="number"
                      min="1"
                      max={selectedInventory?.quantity ?? undefined}
                      step="1"
                      value={quantityToAdd}
                      onChange={(event) =>
                        setQuantityToAdd(Number(event.target.value))
                      }
                      className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={addToCart}
                    className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    <AddIcon fontSize="small" />
                    Add
                  </button>
                </div>
              </div>
            </div>

            {saleError && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {saleError}
              </p>
            )}

            {successMessage && (
              <p
                role="status"
                className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
              >
                {successMessage}
              </p>
            )}

            <div>
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Cart Items
                </h3>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  {cart.length} products
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center">
                  <ShoppingCartIcon className="mb-2 text-slate-400" />
                  <p className="text-sm text-slate-500">
                    Your cart is empty. Select a product and add it.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => {
                    const inventory = stock.find(
                      (record) => record._id === item.inventoryId,
                    );

                    return (
                      <div
                        key={item.inventoryId}
                        className="rounded-lg border border-slate-200 p-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="break-words text-sm font-semibold text-slate-900">
                              {item.itemname}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {formatMoney(item.price)} each
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.inventoryId)}
                            className="shrink-0 rounded-md p-1 text-red-600 hover:bg-red-50"
                            aria-label={`Remove ${item.itemname}`}
                            title="Remove item"
                          >
                            <DeleteOutlineIcon fontSize="small" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div>
                            <label
                              htmlFor={`quantity-${item.inventoryId}`}
                              className="mb-1 block text-xs text-slate-500"
                            >
                              Quantity
                            </label>
                            <input
                              id={`quantity-${item.inventoryId}`}
                              type="number"
                              min="1"
                              max={inventory?.quantity ?? undefined}
                              value={item.quantity}
                              onChange={(event) =>
                                updateCartQuantity(
                                  item.inventoryId,
                                  event.target.value,
                                )
                              }
                              className="h-9 w-20 rounded-md border border-slate-300 px-2 text-sm"
                            />
                          </div>

                          <div className="text-right">
                            <p className="text-xs text-slate-500">Line total</p>
                            <p className="font-bold text-slate-900">
                              {formatMoney(item.quantity * item.price)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="discount"
                className="mb-2 block text-xs font-semibold text-slate-700"
              >
                Discount amount
              </label>
              <input
                id="discount"
                type="number"
                min="0"
                max={subtotal}
                step="0.01"
                value={discount}
                onChange={(event) => setDiscount(event.target.value)}
                className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
              {!discountValid && (
                <p className="mt-1 text-xs text-red-600">
                  Discount must not exceed the subtotal.
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-xs font-semibold text-slate-700"
              >
                Description (optional)
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={2}
                placeholder="Add a note about this sale..."
                className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-600">
                Sale Summary
              </h3>

              <div className="space-y-2 text-sm">
                <SummaryRow label="Products" value={cart.length} />
                <SummaryRow label="Units" value={totalItems} />
                <SummaryRow label="Subtotal" value={formatMoney(subtotal)} />
                <SummaryRow
                  label="Discount"
                  value={`− ${formatMoney(validDiscount)}`}
                  valueClass="text-red-600"
                />
                <SummaryRow label="Tax (21%)" value={formatMoney(tax)} />

                <div className="my-2 border-t border-slate-200" />

                <div className="flex items-center justify-between gap-3">
                  <span className="font-bold text-slate-900">Total</span>
                  <span className="text-lg font-bold text-blue-600">
                    {formatMoney(total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
                className="inline-flex min-h-9  cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                <RestartAltIcon fontSize="small" />
                Clear
              </button>

              {currentSale && (
                <button
                  type="button"
                  onClick={handleReceipt}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-600 hover:bg-blue-100"
                >
                  <VisibilityIcon fontSize="small" />
                  View Receipt
                </button>
              )}

              <button
                type="submit"
                disabled={
                  saving ||
                  cart.length === 0 ||
                  !discountValid ||
                  !customerName.trim()
                }
                className="inline-flex cursor-pointer min-h-9 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <SaveIcon fontSize="small" />
                {saving ? "Saving..." : "Complete Sale"}
              </button>
            </div>
          </form>
        </section>

        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex min-h-16 items-center justify-between gap-4 border-b border-slate-200 px-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Sales Transactions
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                View recorded transactions.
              </p>
            </div>
            <span className="whitespace-nowrap rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600">
              {transactions.length} Sales
            </span>
          </div>

          <div className="w-full min-w-0 overflow-x-auto p-2">
            <CustomizedTables
              props={salesTableData}
              selectedItem={handleSelectTransaction}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => {
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
  };

  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${colors[color]}`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className="mt-1 wrap-break-word text-xl font-bold text-slate-900">
          {value}
        </p>
      </div>
    </div>
  );
};

const SummaryRow = ({ label, value, valueClass = "" }) => (
  <div className="flex items-center justify-between gap-3">
    <span className="text-slate-500">{label}</span>
    <span className={`font-medium text-slate-800 ${valueClass}`}>{value}</span>
  </div>
);

export default Sales;
