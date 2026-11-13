import * as React from "react";
import CustomizedTables from "../../components/Table.jsx";

import PeopleIcon from "@mui/icons-material/People";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SaveIcon from "@mui/icons-material/Save";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PersonIcon from "@mui/icons-material/Person";

import { createCustomerApi,fetchCustomersApi, updateCustomerApi } from "../../api/customersApi.ts";

const Customers = () => {
  const [text, setText] = React.useState("ADD CUSTOMER");
  const [isFetching, setIsFetching] = React.useState(false);
  const [isUpdating, setIsUpdating] = React.useState(false);
  const [customerId, setCustomerId] = React.useState(null);
  const [customers, setCustomers] = React.useState([]);

  const createCustomer = async () => {
    try {
      const newCustomer = await createCustomerApi(formData);
      resetForm();

      return newCustomer;
    } catch (error) {
      throw new Error("Error creating customer: " + error.message);
    }
  };

  const getCustomers = async() => {
    try{
      setIsFetching(true);
      const customers = await fetchCustomersApi();
      setCustomers(customers);
      return customers;
    }catch(error){
      throw new Error("Error fetching customers: " + error.message);
    } finally {
      setIsFetching(false);
    }
  }

  const updateCustomer = async() => {
    try{
      setIsUpdating(true);
      const updatedCustomer = await updateCustomerApi(customerId,formData);
      return updatedCustomer;
    } catch(error){
      throw new Error("Failed to update customer:" + error.message);
    } finally {
      setIsUpdating(false);
    }
  }
  React.useEffect(() => {
    getCustomers();
  }, []);

  const [formData, setFormData] = React.useState({
    name: "",
    contact: "",
    address: "",
    totalPurchases: "",
    email: "",
  });

  // ==========================================
  // SELECT CUSTOMER
  // ==========================================

  const handleClick = (e, row) => {
    e.preventDefault();
    console.log("Selected customer:", row);
    setText("UPDATE CUSTOMER");
    setCustomerId(row._id);
    setFormData({
      name: row.name || "",
      contact: row.contact || "",
      address: row.address || "",
      email: row.email || "",
      totalPurchases: row.totalPurchases || "",
    });
  };

  // ==========================================
  // HANDLE INPUT
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // ==========================================
  // RESET
  // ==========================================

  const resetForm = () => {
    setText("ADD CUSTOMER");

    setFormData({
      name: "",
      contact: "",
      address: "",
      email: "",
    });
  };

  // ==========================================
  // SUBMIT
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (text === "ADD CUSTOMER") {
      await createCustomer();

    } else {
      await updateCustomer();
    }
    await getCustomers();
    resetForm();
    
  };

  // ==========================================
  // DELETE
  // ==========================================

  const handleDelete = () => {
    console.log("Delete customer:", formData);

    resetForm();
  };

  // ==========================================
  // STATISTICS
  // ==========================================

  const totalCustomers = customers?.length;

  const totalPurchases = customers?.reduce(
    (total, customer) => total + (Number(customer.totalPurchases) || 0),
    0,
  );

  const customersWithEmail = customers?.filter(
    (customer) => customer.email,
  ).length;

  const customersWithPhone = customers?.filter(
    (customer) => customer.contact,
  ).length;

  return (
    <div className="w-full min-h-[calc(100vh-60px)] bg-slate-50 p-6 overflow-y-auto">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <PeopleIcon />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Customer Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage customer information, contacts and purchase history.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-px hover:bg-blue-700"
        >
          <PersonAddIcon fontSize="small" />
          Add Customer
        </button>
      </div>

      {/* =====================================================
          STATISTICS
      ===================================================== */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total Customers */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <PeopleIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Total Customers
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {totalCustomers}
            </p>
          </div>
        </div>

        {/* Total Purchases */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-green-600">
            <ShoppingCartIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Total Purchases
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              GH₵ {totalPurchases.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Customers With Email */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
            <EmailIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Email Customers
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {customersWithEmail}
            </p>
          </div>
        </div>

        {/* Customers With Phone */}

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
            <PhoneIcon />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Contacted Customers
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {customersWithPhone}
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
        {/* ===================================================
            CUSTOMER FORM
        =================================================== */}

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {/* Form Header */}

          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <PersonIcon fontSize="small" />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900 cursor-pointer">
                {text === "ADD CUSTOMER" ? "Add Customer" : "Update Customer"}
              </h2>

              <p className="mt-0.5 text-xs text-slate-500 cursor-pointer">
                {text === "ADD CUSTOMER"
                  ? "Create a new customer profile."
                  : "Update the selected customer's information."}
              </p>
            </div>
          </div>

          {/* Form */}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-5">
            {/* -----------------------------------------------
                PERSONAL INFORMATION
            ------------------------------------------------ */}

            <div>
              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Customer Information
              </h3>

              {/* Name */}

              <div className="mb-4 flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="text-xs font-semibold text-slate-700"
                >
                  Customer Name
                </label>

                <div className="relative">
                  <PersonIcon
                    fontSize="small"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter customer name"
                    required
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Phone */}

              <div className="mb-4 flex flex-col gap-2">
                <label
                  htmlFor="contact"
                  className="text-xs font-semibold text-slate-700"
                >
                  Contact Number
                </label>

                <div className="relative">
                  <PhoneIcon
                    fontSize="small"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="contact"
                    type="tel"
                    name="contact"
                    value={formData.contact}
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
                    placeholder="This field is optional"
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
                Address
              </h3>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="address"
                  className="text-xs font-semibold text-slate-700"
                >
                  Customer Address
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
                    placeholder="This field is optional"
                    rows="3"
                    className="w-full resize-y rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>
            </div>

            {/* -----------------------------------------------
                PURCHASE INFORMATION
            ------------------------------------------------ */}

            <div>
              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
                Purchase Information
              </h3>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="totalPurchases"
                  className="text-xs font-semibold text-slate-700"
                >
                  Total Purchases
                </label>

                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">
                    GH₵
                  </span>

                  <input
                    id="totalPurchases"
                    type="number"
                    min="0"
                    step="0.01"
                    name="totalPurchases"
                    value={formData.totalPurchases}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-12 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <p className="text-[11px] text-slate-400">
                  This value should eventually be calculated automatically from
                  the customer's sales.
                </p>
              </div>
            </div>

            {/* -----------------------------------------------
                ACTIONS
            ------------------------------------------------ */}

            <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-4 ">
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex cursor-pointer min-h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RestartAltIcon fontSize="small" />
                Cancel
              </button>

              {text === "UPDATE CUSTOMER" && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex cursor-pointer min-h-9 items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <DeleteOutlineIcon fontSize="small" />
                  Delete
                </button>
              )}

              <button
                type="submit"
                onClick={handleSubmit}
                className="inline-flex cursor-pointer min-h-9 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                {text === "ADD CUSTOMER" ? (
                  <>
                    <PersonAddIcon fontSize="small" />
                    Add Customer
                  </>
                ) : (
                  <>
                    <SaveIcon fontSize="small" />
                    Update Customer
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* ===================================================
            CUSTOMER TABLE
        =================================================== */}

        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {/* Table Header */}

          <div className="flex min-h-16 items-center justify-between gap-4 border-b border-slate-200 px-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Customer List
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                View and manage all registered customers.
              </p>
            </div>

            <div className="whitespace-nowrap rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600">
              {customers?.length} Customers
            </div>
          </div>

          {/* Table */}

          <div className="w-full min-w-0 overflow-x-auto p-2">
            <CustomizedTables
              props={customers}
              selectedItem={handleClick}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Customers;
