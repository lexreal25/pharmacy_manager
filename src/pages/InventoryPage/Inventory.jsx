import React, { useEffect, useState } from "react";
import CustomizedTables from "../../components/Table";
import "./Inventory.css";

import { supplierData } from "../../assets/suppliers";

import Inventory2Icon from "@mui/icons-material/Inventory2";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import InventoryIcon from "@mui/icons-material/Inventory";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import { getProductsApi } from "../../api/productsApi";
import {
  createInventoryApi,
  getInventoryApi,
  updateInventoryApi,
} from "../../api/inventoryApi";

export const InventoryPage = () => {
  const [text, setText] = React.useState("ADD INVENTORY");
  const [product, setProducts] = useState([]);
  const [stock, setStock] = useState([]);
  const [productId, setProductId] = useState("");


  const [formData, setFormData] = React.useState({
    productId: "",
    quantity: "",
    price: "",
    expiryDate: "",
    description: "",
    supplier: "",
  });

  const getProducts = async () => {
    try {
      //fetch all products from the database
      const products = await getProductsApi();
      setProducts(products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const getInventory = async () => {
    try {
      const inventories = await getInventoryApi();
      setStock(inventories);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const inventoryTableData = stock.map((row) => ({
    _id: row._id,
    productName: row.productId?.item ?? "Unknown product",
    category: row.productId?.category ?? "N/A",
    quantity: row.quantity,
    price: `GH₵ ${row.price.toFixed(2)}`,
    expiryDate: new Date(row.expiryDate).toLocaleDateString(),
    supplier: row.supplier,
    stockStatus: row.stockStatus,
  }));

  useEffect(() => {
    getProducts();
    getInventory();
  }, []);

  const createInventory = async () => {
    // e.preventDefault();

    const inventory = await createInventoryApi(formData);
    setFormData({
      productId: "",
      price: "",
      quantity: "",
      description: "",
      expiryDate: "",
      supplier: "",
    });
    return inventory;
  };

  const updateInventory = async () => {
    
    const updatedInventory = await updateInventoryApi(formData);
    return updatedInventory;
  };

  const handleClick = (e, row) => {
    e.preventDefault();

    setText("UPDATE INVENTORY");
    setProductId(row.productId);

    setFormData({
      productId: row.productId || "",
      quantity: row.quantity || "",
      price: row.price || "",
      expiryDate: row.expiryDate || "",
      description: row.description || "",
      supplier: row.supplier || "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text === "ADD INVENTORY") {
      //call api to add inventory to the database
      createInventory(productId,formData);
      inventoryTableData;
    } else {
      updateInventory(productId,formData);
      inventoryTableData;
    }

    resetForm();
  };

  const resetForm = () => {
    setText("ADD INVENTORY");

    setFormData({
      productId: "",
      quantity: "",
      price: "",
      expiryDate: "",
      description: "",
      supplier: "",
    });
  };

  const handleDelete = () => {
    console.log("Delete inventory:", formData);

    resetForm();
  };

  return (
    <div className="inventory-page">
      {/* =================================
          PAGE HEADER
      ================================== */}

      <div className="inventory-header">
        <div className="inventory-title">
          <div className="inventory-title-icon">
            <Inventory2Icon />
          </div>

          <div>
            <h1>Inventory Management</h1>

            <p>Manage your products, stock levels, suppliers and inventory.</p>
          </div>
        </div>

        <button type="button" className="add-inventory-btn" onClick={resetForm}>
          <AddIcon />
          Add Inventory
        </button>
      </div>

      {/* =================================
          INVENTORY STATS
      ================================== */}

      <div className="inventory-stats">
        <div className="inventory-stat-card">
          <div className="inventory-stat-icon blue">
            <InventoryIcon />
          </div>

          <div>
            <span>Total Items</span>
            <strong>{stock.length}</strong>
          </div>
        </div>

        <div className="inventory-stat-card">
          <div className="inventory-stat-icon orange">
            <WarningAmberIcon />
          </div>

          <div>
            <span>Low Stock</span>
            <strong>10</strong>
          </div>
        </div>

        <div className="inventory-stat-card">
          <div className="inventory-stat-icon red">
            <RemoveShoppingCartIcon />
          </div>

          <div>
            <span>Out of Stock</span>
            <strong>5</strong>
          </div>
        </div>

        <div className="inventory-stat-card">
          <div className="inventory-stat-icon purple">
            <Inventory2Icon />
          </div>

          <div>
            <span>Expired</span>
            <strong>2</strong>
          </div>
        </div>
      </div>

      {/* =================================
          MAIN CONTENT
      ================================== */}

      <div className="inventory-content">
        {/* =================================
            INVENTORY FORM
        ================================== */}

        <section className="inventory-form-card">
          <div className="inventory-form-header">
            <div className="form-header-icon">
              <Inventory2Icon />
            </div>

            <div>
              <h2>
                {text === "ADD INVENTORY"
                  ? "Add Inventory"
                  : "Update Inventory"}
              </h2>

              <p>
                {text === "ADD INVENTORY"
                  ? "Add a new product to your inventory."
                  : "Update the selected inventory item."}
              </p>
            </div>
          </div>

          <form className="inventory-form" onSubmit={handleSubmit}>
            {/* PRODUCT INFORMATION */}

            <div className="form-section">
              <div className="form-section-title">
                <span>Product Information</span>
              </div>

              <div className="form-group">
                <label htmlFor="productId">Product Name</label>

                <select
                  id="productId"
                  name="productId"
                  value={formData.productId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Product</option>
                  {product?.map((item) => (
                    <option value={item._id} key={item._id}>
                      {item.item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="quantity">Quantity</label>

                  <input
                    id="quantity"
                    type="number"
                    min="0"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Enter quantity"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="price">
                    Unit Price <span>GH₵</span>
                  </label>

                  <div className="price-input">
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
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* SUPPLIER & EXPIRY */}

            <div className="form-section">
              <div className="form-section-title">
                <span>Stock Details</span>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="supplier">Supplier</label>

                  <select
                    id="supplier"
                    name="supplier"
                    value={formData.supplier}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Supplier</option>

                    {supplierData.map((supplier, index) => (
                      <option value={supplier.name} key={index}>
                        {supplier.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="expiryDate">Expiry Date</label>

                  <input
                    id="expiryDate"
                    type="date"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}

            <div className="form-section">
              <div className="form-section-title">
                <span>Additional Information</span>
              </div>

              <div className="form-group">
                <label htmlFor="description">Description</label>

                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Add a note or description about this product..."
                  rows="4"
                />
              </div>
            </div>

            {/* ACTIONS */}

            <div className="inventory-form-actions">
              <button type="button" className="reset-btn" onClick={resetForm}>
                <RestartAltIcon />
                Cancel
              </button>

              {text === "UPDATE INVENTORY" && (
                <button
                  type="button"
                  className="delete-btn"
                  onClick={handleDelete}
                >
                  <DeleteOutlineIcon />
                  Delete
                </button>
              )}

              <button type="submit" className="save-btn">
                {text === "ADD INVENTORY" ? (
                  <>
                    <AddIcon />
                    Add Inventory
                  </>
                ) : (
                  <>
                    <SaveIcon />
                    Update Inventory
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* =================================
            INVENTORY TABLE
        ================================== */}

        <section className="inventory-table-card">
          <div className="inventory-table-header">
            <div>
              <h2>Inventory List</h2>

              <p>View and manage all inventory items.</p>
            </div>

            <div className="inventory-count">{stock.length} Items</div>
          </div>

          <div className="inventory-table-wrapper">
            <CustomizedTables
              props={inventoryTableData}
              selectedItem={handleClick}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default InventoryPage;
