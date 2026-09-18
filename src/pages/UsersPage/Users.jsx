import React from "react";
import "./Users.css";

import CustomizedTables from "../../components/Table";
import { users } from "../../assets/users";

import PeopleIcon from "@mui/icons-material/People";
import PersonIcon from "@mui/icons-material/Person";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import SaveIcon from "@mui/icons-material/Save";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

const Users = () => {

  const [isEditing, setIsEditing] = React.useState(false);

  const [formData, setFormData] = React.useState({
    fullName: "",
    username: "",
    password: "",
    email: "",
    role: "",
    status: "Active",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClick = (e, row) => {
    e.preventDefault();

    setIsEditing(true);

    setFormData({
      fullName: row.fullName || "",
      username: row.username || "",
      password: "",
      email: row.email || "",
      role: row.role || "",
      status: row.status || "Active",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEditing) {
      console.log("Updating user:", formData);
    } else {
      console.log("Creating user:", formData);
    }
  };

  const handleDelete = () => {
    console.log("Deleting user:", formData);
  };

  const handleNewUser = () => {
    setIsEditing(false);

    setFormData({
      fullName: "",
      username: "",
      password: "",
      email: "",
      role: "",
      status: "Active",
    });
  };

  return (
    <div className="users-wrapper">

      {/* =================================
          PAGE HEADER
      ================================= */}

      <div className="users-header">

        <div>
          <div className="page-title">
            <h1>User Management</h1>

            <span className="admin-badge">
              Administration
            </span>
          </div>

          <p>
            Manage users, roles, permissions, and account access.
          </p>
        </div>

        <button
          className="new-user-btn"
          onClick={handleNewUser}
        >
          <AddIcon />
          Add New User
        </button>

      </div>


      {/* =================================
          STATISTICS
      ================================= */}

      <div className="user-stats">

        <div className="stat-card">

          <div className="stat-icon blue">
            <PeopleIcon />
          </div>

          <div>
            <span>Total Users</span>
            <strong>{users.length}</strong>
          </div>

        </div>


        <div className="stat-card">

          <div className="stat-icon green">
            <PersonIcon />
          </div>

          <div>
            <span>Active Users</span>
            <strong>
              {users.filter(
                (user) => user.status === "Active"
              ).length}
            </strong>
          </div>

        </div>


        <div className="stat-card">

          <div className="stat-icon orange">
            <AdminPanelSettingsIcon />
          </div>

          <div>
            <span>Administrators</span>
            <strong>
              {users.filter(
                (user) => user.role === "Admin"
              ).length}
            </strong>
          </div>

        </div>


        <div className="stat-card">

          <div className="stat-icon red">
            <PersonOffIcon />
          </div>

          <div>
            <span>Inactive Users</span>
            <strong>
              {users.filter(
                (user) => user.status === "Inactive"
              ).length}
            </strong>
          </div>

        </div>

      </div>


      {/* =================================
          MAIN CONTENT
      ================================= */}

      <div className="users-container">


        {/* =================================
            USER FORM
        ================================= */}

        <div className="user-form-section">

          <div className="form-header">

            <div className="form-title-icon">
              <PersonIcon />
            </div>

            <div>
              <h2>
                {isEditing
                  ? "Update User"
                  : "Create User"}
              </h2>

              <p>
                {isEditing
                  ? "Update the user's account information."
                  : "Create a new user account."}
              </p>
            </div>

          </div>


          <form
            className="form-container"
            onSubmit={handleSubmit}
          >

            {/* USER INFORMATION */}

            <div className="form-section-title">
              <span>Personal Information</span>
            </div>


            <div className="form-row">

              <div className="form-group">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Username
                </label>

                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter username"
                  required
                />

              </div>

            </div>


            <div className="form-group">

              <label>
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="user@example.com"
                required
              />

            </div>


            {/* SECURITY */}

            <div className="form-section-title">
              <span>Account Security</span>
            </div>


            <div className="password-input">

              <LockOutlinedIcon />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={
                  isEditing
                    ? "Leave blank to keep current password"
                    : "Create password"
                }
                minLength="8"
                required={!isEditing}
              />

            </div>


            {/* ROLE + STATUS */}

            <div className="form-row">

              <div className="form-group">

                <label>
                  Role
                </label>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select role
                  </option>

                  <option value="Admin">
                    Administrator
                  </option>

                  <option value="User">
                    User
                  </option>

                  <option value="Manager">
                    Manager
                  </option>

                </select>

              </div>


              <div className="form-group">

                <label>
                  Account Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >

                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>

                </select>

              </div>

            </div>


            {/* ACTIONS */}

            <div className="form-actions">

              {isEditing && (
                <button
                  type="button"
                  className="delete-user-btn"
                  onClick={handleDelete}
                >
                  <DeleteOutlineIcon />

                  Delete User
                </button>
              )}


              <button
                type="submit"
                className="save-user-btn"
              >

                {isEditing ? (
                  <>
                    <SaveIcon />
                    Update User
                  </>
                ) : (
                  <>
                    <AddIcon />
                    Create User
                  </>
                )}

              </button>

            </div>

          </form>

        </div>


        {/* =================================
            USER TABLE
        ================================= */}

        <div className="user-table-section">

          <div className="table-header">

            <div>

              <h2>
                Registered Users
              </h2>

              <p>
                View and manage all users in your system.
              </p>

            </div>

            <span className="user-count">
              {users.length} Users
            </span>

          </div>


          <div className="table-wrapper">

            <CustomizedTables
              props={users}
              selectedItem={handleClick}
            />

          </div>

        </div>

      </div>

    </div>
  );
};

export default Users;