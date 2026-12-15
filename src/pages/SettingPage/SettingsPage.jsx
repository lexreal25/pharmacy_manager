import React, { useState, useEffect } from "react";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import PersonIcon from "@mui/icons-material/Person";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SecurityIcon from "@mui/icons-material/Security";
import LanguageIcon from "@mui/icons-material/Language";
import SaveIcon from "@mui/icons-material/Save";
import LockIcon from "@mui/icons-material/Lock";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { fetchSettingsApi, createSettingsApi } from "../../api/settingsApi.js";

export const Settings = () => {
  const [activeSection, setActiveSection] = useState("business");
  const [, setBsProfile] = useState("");
  const [isSaving, setSaving] = useState(false);

  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  const initials = user.firstName.charAt(0) + user.lastName.charAt(0);

  const [settings, setSettings] = useState({
    bsName: "",
    bsEmail: "",
    bsContact: "",
    bsAddress: "",
    // currency: "GHS",
    // language: "English",
    bsSlogan: "",
    bsSocialMediaLinks: {
      facebook: "",
      // twitter:"",
      instagram: "",
      website: "",
      // linkedin:""
    },
    // timezone: "America/Toronto",

    // notifications: true,
    // emailNotifications: true,
    // lowStockAlerts: true,
    // salesAlerts: true,

    // darkMode: false,
  });

  const fetchSettings = async () => {
    try {
      const response = await fetchSettingsApi();
      setBsProfile(response.data);
    } catch (error) {
      console.error("Error fetching settings:", error);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async () => {
    //call the API to save the settings
    try {
      setSaving(true);
      const response = await createSettingsApi(settings);
      console.log("Settings saved:", response);
      alert("Settings saved successfully!");
    } catch (error) {
      console.log(error);
    }
    finally{
      setSaving(false);
      resetForm();
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name.startsWith("bsSocialMediaLinks.")) {
      const field = name.split(".")[1];
      setSettings((prev) => ({
        ...prev,
        bsSocialMediaLinks: {
          ...prev.bsSocialMediaLinks,
          [field]: value,
        },
      }));
      return;
    }
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const resetForm = () => {
    setSettings({
    bsName: "",
    bsEmail: "",
    bsContact: "",
    bsAddress: "",
    // currency: "GHS",
    // language: "English",
    bsSlogan: "",
    bsSocialMediaLinks: {
      facebook: "",
      // twitter:"",
      instagram: "",
      website: "",
      // linkedin:""
    },
    // timezone: "America/Toronto",

    // notifications: true,
    // emailNotifications: true,
    // lowStockAlerts: true,
    // salesAlerts: true,

    // darkMode: false,
  })
  }
  const sections = [
    {
      id: "business",
      label: "Business Profile",
      icon: <BusinessCenterIcon />,
    },
    {
      id: "account",
      label: "Account",
      icon: <PersonIcon />,
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: <NotificationsIcon />,
    },
    {
      id: "security",
      label: "Security",
      icon: <SecurityIcon />,
    },
    {
      id: "system",
      label: "System Preferences",
      icon: <LanguageIcon />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* PAGE HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage your business, account, and application preferences.
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* =========================
            SETTINGS SIDEBAR
        ========================= */}

        <div className="w-full lg:w-64">
          <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`mb-1 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                  activeSection === section.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {section.icon}

                <span>{section.label}</span>
              </button>
            ))}
          </div>

          {/* Danger Zone */}

          <button
            onClick={() => setActiveSection("danger")}
            className={`mt-3 flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition ${
              activeSection === "danger"
                ? "border-red-200 bg-red-50 text-red-600"
                : "border-slate-200 bg-white text-red-500 hover:bg-red-50"
            }`}
          >
            <DeleteForeverIcon />

            <span>Danger Zone</span>
          </button>
        </div>

        {/* =========================
            SETTINGS CONTENT
        ========================= */}

        {/* BUSINESS PROFILE */}

        <div className="flex-1">
          {activeSection === "business" && (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  Business Profile
                </h2>
                <div className=""></div>

                <p className="mt-1 text-sm text-slate-500">
                  Update your business information.
                </p>
              </div>

              <div className="space-y-6 p-6">
                {/* Business Logo */}

                <div className="flex items-center gap-5">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-400 to-blue-600 text-xl font-bold text-white shadow-lg">
                    EMS
                  </div>

                  <div>
                    <h3 className="font-medium text-slate-800">
                      Business Logo
                    </h3>

                    <p className="mb-3 text-sm text-slate-500">
                      Upload your business logo.
                    </p>

                    <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                      Change Logo
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* Business Name */}

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Business Name
                    </label>

                    <input
                      type="text"
                      name="bsName"
                      value={settings.bsName}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Business Slogan
                    </label>

                    <input
                      type="text"
                      name="bsSlogan"
                      value={settings.bsSlogan}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Email */}

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Business Email
                    </label>

                    <input
                      type="email"
                      name="bsEmail"
                      value={settings.bsEmail}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Phone */}

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Phone Number
                    </label>

                    <input
                      type="text"
                      name="bsContact"
                      value={settings.bsContact}
                      onChange={handleChange}
                      placeholder="+1 (000) 000-0000"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  {/*Social Media */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Facebook Link
                    </label>

                    <input
                      type="text"
                      name="bsSocialMediaLinks.facebook"
                      value={settings.bsSocialMediaLinks.facebook}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Instagram Link
                    </label>

                    <input
                      type="text"
                      name="bsSocialMediaLinks.instagram"
                      value={settings.bsSocialMediaLinks.instagram}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Website Link
                    </label>

                    <input
                      type="text"
                      name="bsWebsite"
                      value={settings.bsWebsite}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  {/* Currency */}

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Currency
                    </label>

                    <select
                      name="currency"
                      value={settings.currency}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="CAD">CAD — Canadian Dollar</option>
                      {/* <option value="USD">USD — US Dollar</option>
                      <option value="GBP">GBP — British Pound</option>
                      <option value="EUR">EUR — Euro</option> */}
                      <option value="GHS">GHS — Ghanaian Cedi</option>
                    </select>
                  </div>
                </div>

                {/* Address */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Business Address
                  </label>

                  <textarea
                    name="bsAddress"
                    value={settings.bsAddress}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Enter your business address"
                    className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* Save */}

              <div className="flex justify-end border-t border-slate-200 bg-slate-50 p-5">
                <button
                  onClick={handleSave}
                  className="flex items-center cursor-pointer gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <SaveIcon fontSize="small" />
                  {isSaving? "Saving...":"Save Changes"}
                </button>
              </div>
            </div>
          )}
          {/* BUSINESS PROFILE ENDS */}

          {/* =========================
              ACCOUNT
          ========================= */}

          {activeSection === "account" && (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  Account Settings
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Manage your personal account information.
                </p>
              </div>

              <div className="space-y-5 p-6">
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-600">
                    {initials.toUpperCase()}
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      Administrator
                    </h3>

                    <p className="text-sm text-slate-500">{user.email}</p>

                    <span className="mt-1 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                      {user.role.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      First Name
                    </label>

                    <input
                      type="text"
                      placeholder="First name"
                      value={user.firstName.toUpperCase()}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Last Name
                    </label>

                    <input
                      type="text"
                      placeholder="Last name"
                      value={user.lastName.toUpperCase()}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={user.email}
                    readOnly
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* =========================
              ACCOUNT END
          ========================= */}

          {/* =========================
              NOTIFICATIONS
          ========================= */}

          {activeSection === "notifications" && (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  Notifications
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Control how EMS notifies you about your business.
                </p>
              </div>

              <div className="divide-y divide-slate-200">
                <SettingToggle
                  title="Notifications"
                  description="Enable application notifications."
                  name="notifications"
                  checked={settings.notifications}
                  onChange={handleChange}
                />

                <SettingToggle
                  title="Email Notifications"
                  description="Receive important business notifications by email."
                  name="emailNotifications"
                  checked={settings.emailNotifications}
                  onChange={handleChange}
                />

                <SettingToggle
                  title="Low Stock Alerts"
                  description="Notify you when products reach their minimum stock level."
                  name="lowStockAlerts"
                  checked={settings.lowStockAlerts}
                  onChange={handleChange}
                />

                <SettingToggle
                  title="Sales Alerts"
                  description="Receive notifications when a new sale is completed."
                  name="salesAlerts"
                  checked={settings.salesAlerts}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}
          {/* =========================
              NOTIFICATIONS
          ========================= */}

          {/* =========================
              SECURITY
          ========================= */}

          {activeSection === "security" && (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  Security
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Protect your account and business data.
                </p>
              </div>

              <div className="space-y-6 p-6">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 p-5">
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                      <LockIcon />
                    </div>

                    <div>
                      <h3 className="font-medium text-slate-800">Password</h3>

                      <p className="text-sm text-slate-500">
                        Last changed recently
                      </p>
                    </div>
                  </div>

                  <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                    Change Password
                  </button>
                </div>

                <div className="rounded-lg border border-slate-200 p-5">
                  <h3 className="font-medium text-slate-800">
                    Two-Factor Authentication
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Add an additional layer of security to your account.
                  </p>

                  <button className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                    Enable 2FA
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* =========================
              SECURITY ENDS
          ========================= */}

          {/* =========================
              SYSTEM
          ========================= */}

          {activeSection === "system" && (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  System Preferences
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Configure how EMS works for your business.
                </p>
              </div>

              <div className="space-y-6 p-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Language
                  </label>

                  <select
                    name="language"
                    value={settings.language}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm md:w-1/2"
                  >
                    <option>English</option>
                    <option>French</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Time Zone
                  </label>

                  <select
                    name="timezone"
                    value={settings.timezone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm md:w-1/2"
                  >
                    {/* <option value="America/Toronto">
                      Eastern Time — Toronto
                    </option> */}

                    <option value="America/Vancouver" defaultValue>
                      Greenwich Meridian - Ghana
                    </option>

                    {/* <option value="America/Edmonton">
                      Mountain Time — Edmonton
                    </option> */}

                    {/* <option value="America/Winnipeg">
                      Central Time — Winnipeg
                    </option> */}
                  </select>
                </div>

                <SettingToggle
                  title="Dark Mode"
                  description="Use a darker interface throughout the application."
                  name="darkMode"
                  checked={settings.darkMode}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}

          {/* =========================
              DANGER ZONE
          ========================= */}

          {activeSection === "danger" && (
            <div className="rounded-xl border border-red-200 bg-white shadow-sm">
              <div className="border-b border-red-100 bg-red-50 p-6">
                <h2 className="text-lg font-semibold text-red-700">
                  Danger Zone
                </h2>

                <p className="mt-1 text-sm text-red-600">
                  These actions can permanently affect your business data.
                </p>
              </div>

              <div className="space-y-5 p-6">
                <div className="flex flex-col justify-between gap-4 rounded-lg border border-red-200 p-5 md:flex-row md:items-center">
                  <div>
                    <h3 className="font-semibold text-slate-800">
                      Delete Business Data
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Permanently delete your business data.
                    </p>
                  </div>

                  <button className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
                    <DeleteForeverIcon fontSize="small" />
                    Delete Data
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================
   TOGGLE COMPONENT
========================= */

const SettingToggle = ({ title, description, name, checked, onChange }) => {
  return (
    <div className="flex items-center justify-between gap-4 p-6">
      <div>
        <h3 className="font-medium text-slate-800">{title}</h3>

        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>

      <label className="relative inline-flex cursor-pointer items-center">
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />

        <div className="h-6 w-11 rounded-full bg-slate-300 transition peer-checked:bg-blue-600 after:absolute after:left-2px after:top-2px after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-all peer-checked:after:translate-x-full" />
      </label>
    </div>
  );
};
