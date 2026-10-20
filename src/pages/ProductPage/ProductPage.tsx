import React, { useState, useEffect } from "react";
import CustomizedTables from "../../components/Table";
// @ts-expect-error CSS is loaded by the bundler and has no TypeScript declarations.
import "./Products.css";

import Inventory2Icon from "@mui/icons-material/Inventory2";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import BusinessIcon from "@mui/icons-material/Business";
import CategoryIcon from "@mui/icons-material/Category";
import {
  createProductApi,
  getProductsApi,
  updateProductApi,
} from "../../api/productsApi";
import { Product } from "../../types/product.type";

export const Products = () => {
  const [txt, setTxt] = useState("ADD PRODUCT");
  const [products, setProducts] = useState<Product[]>([]);
  const [productId, setProductId] = useState("");

  const [formData, setFormData] = useState({
    item: "",
    category: "",
    manufacturer: "",
    weight: "",
    description: "",
  });

  //get all products
  const getProducts = async () => {
    try {
      //fetch all products from the database
      const products = await getProductsApi();
      setProducts(products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  //update  product
  const handleClick = async (
    e: React.FormEvent<HTMLFormElement>,
    row: Product,
  ) => {
    e.preventDefault();

    //set the product id
    setProductId(row._id);

    setFormData({
      item: row.item || "",
      category: row.category || "",
      manufacturer: row.manufacturer || "",
      weight: row.weight?.toString() || "",
      description: row.description || "",
    });

    setTxt("UPDATE PRODUCT");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateProduct = async () => {
    const newProduct = await createProductApi({
      ...formData,
      weight: Number(formData.weight),
    });
    setFormData({
      item: "",
      category: "",
      manufacturer: "",
      weight: "",
      description: "",
    });
    return newProduct;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (txt === "ADD PRODUCT") {
      await handleCreateProduct();

      console.log("Product added:", formData);
    } else {
      await updateProductApi(productId, {
        ...formData,
        weight: Number(formData.weight),
      });
      console.log("Product updated:", formData);
    }
    //refresh the table
    await getProducts();
    resetForm();
  };

  const resetForm = () => {
    setTxt("ADD PRODUCT");

    setFormData({
      item: "",
      category: "",
      manufacturer: "",
      weight: "",
      description: "",
    });
  };

  const handleDelete = () => {
    console.log("Delete product:", formData);

    resetForm();
  };

  return (
    <div className="products-page">
      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div className="products-header">
        <div className="products-title">
          <div className="products-title-icon">
            <Inventory2Icon />
          </div>

          <div>
            <h1>Product Management</h1>

            <p>
              Create, update and manage the products available in your business.
            </p>
          </div>
        </div>

        <button type="button" className="add-product-btn" onClick={resetForm}>
          <AddIcon />
          Add Product
        </button>
      </div>

      {/* =====================================================
          PRODUCT STATS
      ===================================================== */}

      <div className="products-stats">
        <div className="product-stat-card">
          <div className="product-stat-icon blue">
            <Inventory2Icon />
          </div>

          <div>
            <span>Total Products</span>
            <strong>{products.length}</strong>
          </div>
        </div>

        <div className="product-stat-card">
          <div className="product-stat-icon green">
            <CategoryIcon />
          </div>

          <div>
            <span>Categories</span>
            <strong>
              {
                new Set(
                  products.map((product) => product.category).filter(Boolean),
                ).size
              }
            </strong>
          </div>
        </div>

        <div className="product-stat-card">
          <div className="product-stat-icon purple">
            <BusinessIcon />
          </div>

          <div>
            <span>Manufacturers</span>
            <strong>
              {
                new Set(
                  products
                    .map((product) => product.manufacturer)
                    .filter(Boolean),
                ).size
              }
            </strong>
          </div>
        </div>

        <div className="product-stat-card">
          <div className="product-stat-icon orange">
            <Inventory2Icon />
          </div>

          <div>
            <span>Active Products</span>
            <strong>{products.length}</strong>
          </div>
        </div>
      </div>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="products-content">
        {/* ===================================================
            PRODUCT FORM
        =================================================== */}

        <section className="product-form-card">
          <div className="product-form-header">
            <div className="product-form-icon">
              <Inventory2Icon />
            </div>

            <div>
              <h2>
                {txt === "ADD PRODUCT" ? "Add Product" : "Update Product"}
              </h2>

              <p>
                {txt === "ADD PRODUCT"
                  ? "Add a new product to your business."
                  : "Update the selected product information."}
              </p>
            </div>
          </div>

          <form className="product-form" onSubmit={handleSubmit}>
            {/* PRODUCT INFORMATION */}

            <div className="product-form-section">
              <div className="product-section-title">
                <span>Product Information</span>
              </div>

              <div className="product-form-group">
                <label htmlFor="item">Product Name</label>

                <input
                  id="item"
                  type="text"
                  name="item"
                  placeholder="Enter product name"
                  value={formData.item}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-row">
                <div className="product-form-group">
                  <label htmlFor="category">Category/Type</label>

                  <input
                    id="category"
                    type="text"
                    name="category"
                    placeholder="e.g. Painkiller, Antibiotic, Supplement"
                    value={formData.category}
                    onChange={handleChange}
                  />
                </div>

                <div className="product-form-group">
                  <label htmlFor="weight">Weight(if applicable)</label>

                  <input
                    id="weight"
                    type="text"
                    name="weight"
                    placeholder="eg. 500mg or 1kg"
                    value={formData.weight}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* BUSINESS INFORMATION */}

            <div className="product-form-section">
              <div className="product-section-title">
                <span>Business Information</span>
              </div>

              <div className="product-form-group">
                <label htmlFor="manufacturer">Manufacturer / Brand</label>

                <input
                  id="manufacturer"
                  type="text"
                  name="manufacturer"
                  placeholder="Enter manufacturer or brand"
                  value={formData.manufacturer}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* DESCRIPTION */}

            <div className="product-form-section">
              <div className="product-section-title">
                <span>Additional Information</span>
              </div>

              <div className="product-form-group">
                <label htmlFor="description">Description</label>

                <textarea
                  id="description"
                  name="description"
                  placeholder="Add a description about this product..."
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                />
              </div>
            </div>

            {/* ACTIONS */}

            <div className="product-form-actions">
              <button
                type="button"
                className="product-reset-btn"
                onClick={resetForm}
              >
                <RestartAltIcon />
                Cancel
              </button>

              {txt === "UPDATE PRODUCT" && (
                <button
                  type="button"
                  className="product-delete-btn"
                  onClick={handleDelete}
                >
                  <DeleteOutlineIcon />
                  Delete
                </button>
              )}

              <button type="submit" className="product-save-btn">
                {txt === "ADD PRODUCT" ? (
                  <>
                    <AddIcon />
                    Add Product
                  </>
                ) : (
                  <>
                    <SaveIcon />
                    Update Product
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* ===================================================
            PRODUCT TABLE
        =================================================== */}

        <section className="products-table-card">
          <div className="products-table-header">
            <div>
              <h2>Product List</h2>

              <p>View and manage all products in your system.</p>
            </div>

            <div className="products-count">{products.length} Products</div>
          </div>

          <div className="products-table-wrapper">
            <CustomizedTables props={products} selectedItem={handleClick} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Products;
