import React, { useState } from "react";
import CustomizedTables from "../../components/Table";
import suppliers from "../../assets/suppliersData";

import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import AddBusinessIcon from "@mui/icons-material/AddBusiness";
import SaveIcon from "@mui/icons-material/Save";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import BusinessIcon from "@mui/icons-material/Business";
import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import InventoryIcon from "@mui/icons-material/Inventory";

export const SuppliersPage = () => {
  const [text, setText] = useState("ADD SUPPLIER");

  const [formData, setFormData] = useState({
    supplierName: "",
    contact: "",
    phone: "",
    email: "",
    address: "",
  });

  // ==========================================
  // HANDLE INPUT
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // SELECT SUPPLIER
  // ==========================================

  const handleClick = (e, row) => {
    e.preventDefault();

    setText("UPDATE SUPPLIER");

    setFormData({
      supplierName: row.supplierName || "",
      contact: row.contact || "",
      phone: row.phone || "",
      email: row.email || "",
      address: row.address || "",
    });
  };

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {
    setText("ADD SUPPLIER");

    setFormData({
      supplierName: "",
      contact: "",
      phone: "",
      email: "",
      address: "",
    });
  };

  // ==========================================
  // SUBMIT FORM
  // ==========================================

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text === "ADD SUPPLIER") {
      suppliers.push({
        ...formData,
      });

      console.log("Supplier added:", formData);
    } else {
      console.log("Supplier updated:", formData);
    }

    resetForm();
  };

  // ==========================================
  // DELETE SUPPLIER
  // ==========================================

  const handleDelete = () => {
    console.log("Delete supplier:", formData);

    resetForm();
  };

  // ==========================================
  // STATISTICS
  // ==========================================

  const totalSuppliers = suppliers.length;

  const suppliersWithEmail = suppliers.filter(
    (supplier) => supplier.email
  ).length;

  const suppliersWithPhone = suppliers.filter(
    (supplier) => supplier.phone
  ).length;

  const suppliersWithAddress = suppliers.filter(
    (supplier) => supplier.address
  ).length;

  return (
    <div className="w-full min-h-[calc(100vh-60px)] bg-slate-50 p-6 overflow-y-auto">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <LocalShippingIcon />
          </div>

          <div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Supplier Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage suppliers, contacts and business relationships.
            </p>

          </div>

        </div>


        <button
          type="button"
          onClick={resetForm}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-px hover:bg-blue-700"
        >
          <AddBusinessIcon fontSize="small" />
          Add Supplier
        </button>

      </div>


      {/* =====================================================
          STATISTICS
      ===================================================== */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* Total Suppliers */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <LocalShippingIcon />
          </div>

          <div>

            <p className="text-xs font-medium text-slate-500">
              Total Suppliers
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {totalSuppliers}
            </p>

          </div>

        </div>


        {/* Email Suppliers */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
            <EmailIcon />
          </div>

          <div>

            <p className="text-xs font-medium text-slate-500">
              Email Contacts
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {suppliersWithEmail}
            </p>

          </div>

        </div>


        {/* Phone Suppliers */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-green-600">
            <PhoneIcon />
          </div>

          <div>

            <p className="text-xs font-medium text-slate-500">
              Phone Contacts
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {suppliersWithPhone}
            </p>

          </div>

        </div>


        {/* Addresses */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
            <LocationOnIcon />
          </div>

          <div>

            <p className="text-xs font-medium text-slate-500">
              Registered Addresses
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {suppliersWithAddress}
            </p>

          </div>

        </div>

      </div>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">


        {/* ===================================================
            SUPPLIER FORM
        =================================================== */}

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* Form Header */}

          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <BusinessIcon fontSize="small" />
            </div>

            <div>

              <h2 className="text-base font-bold text-slate-900">
                {text === "ADD SUPPLIER"
                  ? "Add Supplier"
                  : "Update Supplier"}
              </h2>

              <p className="mt-0.5 text-xs text-slate-500">
                {text === "ADD SUPPLIER"
                  ? "Create a new supplier profile."
                  : "Update the selected supplier information."}
              </p>

            </div>

          </div>


          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 p-5"
          >

            {/* -----------------------------------------------
                COMPANY INFORMATION
            ------------------------------------------------ */}

            <div>

              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Supplier Information
              </h3>


              <div className="flex flex-col gap-2">

                <label
                  htmlFor="supplierName"
                  className="text-xs font-semibold text-slate-700"
                >
                  Supplier Name
                </label>

                <div className="relative">

                  <BusinessIcon
                    fontSize="small"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="supplierName"
                    type="text"
                    name="supplierName"
                    value={formData.supplierName}
                    onChange={handleChange}
                    placeholder="Enter supplier name"
                    required
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                </div>

              </div>

            </div>


            {/* -----------------------------------------------
                CONTACT INFORMATION
            ------------------------------------------------ */}

            <div>

              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Contact Information
              </h3>


              {/* Contact Person */}

              <div className="mb-4 flex flex-col gap-2">

                <label
                  htmlFor="contact"
                  className="text-xs font-semibold text-slate-700"
                >
                  Contact Person
                </label>

                <div className="relative">

                  <PersonIcon
                    fontSize="small"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="contact"
                    type="text"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="Enter contact person's name"
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                </div>

              </div>


              {/* Phone */}

              <div className="mb-4 flex flex-col gap-2">

                <label
                  htmlFor="phone"
                  className="text-xs font-semibold text-slate-700"
                >
                  Phone Number
                </label>

                <div className="relative">

                  <PhoneIcon
                    fontSize="small"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                </div>

              </div>


              {/* Email */}

              <div className="flex flex-col gap-2">

                <label
                  htmlFor="email"
                  className="text-xs font-semibold text-slate-700"
                >
                  Email Address
                </label>

                <div className="relative">

                  <EmailIcon
                    fontSize="small"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                </div>

              </div>

            </div>


            {/* -----------------------------------------------
                ADDRESS
            ------------------------------------------------ */}

            <div>

              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Business Address
              </h3>

              <div className="flex flex-col gap-2">

                <label
                  htmlFor="address"
                  className="text-xs font-semibold text-slate-700"
                >
                  Address
                </label>

                <div className="relative">

                  <LocationOnIcon
                    fontSize="small"
                    className="pointer-events-none absolute left-3 top-3 text-slate-400"
                  />

                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter supplier address"
                    rows="3"
                    className="w-full resize-y rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                </div>

              </div>

            </div>


            {/* -----------------------------------------------
                ACTION BUTTONS
            ------------------------------------------------ */}

            <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-4">

              <button
                type="button"
                onClick={resetForm}
                className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RestartAltIcon fontSize="small" />
                Cancel
              </button>


              {text === "UPDATE SUPPLIER" && (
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
                {text === "ADD SUPPLIER" ? (
                  <>
                    <AddBusinessIcon fontSize="small" />
                    Add Supplier
                  </>
                ) : (
                  <>
                    <SaveIcon fontSize="small" />
                    Update Supplier
                  </>
                )}
              </button>

            </div>

          </form>

        </section>


        {/* ===================================================
            SUPPLIER TABLE
        =================================================== */}

        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}

          <div className="flex min-h-16 items-center justify-between gap-4 border-b border-slate-200 px-5">

            <div>

              <h2 className="text-base font-bold text-slate-900">
                Supplier List
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                View and manage all registered suppliers.
              </p>

            </div>


            <div className="whitespace-nowrap rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600">
              {suppliers.length} Suppliers
            </div>

          </div>


          {/* Table */}

          <div className="w-full min-w-0 overflow-x-auto p-2">

            <CustomizedTables
              props={suppliers}
              selectedItem={handleClick}
            />

          </div>

        </section>

      </div>

    </div>
  );
};

export default SuppliersPage;