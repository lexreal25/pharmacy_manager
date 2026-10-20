import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const emsImage = new URL("../../assets/ems2.png", import.meta.url).href;
// The stylesheet is handled by the bundler; TypeScript has no declaration for CSS side-effect imports.
// @ts-expect-error CSS files are not TypeScript modules.
import "./Login.css";

import {
  Visibility,
  VisibilityOff,
  MailOutline,
  LockOutlined,
} from "@mui/icons-material";

import { loginUser } from "../../api/authApi";
import type { LoginCredentials } from "../../types/auth.types";



export const Login: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<LoginCredentials>({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const data = await loginUser(formData);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/dashboard", { replace: true });
    } catch (error: unknown) {
      setError(
        error instanceof Error
          ? error.message
          : "Login failed. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Left Section */}
      <div className="login-left-section">
        <img src={emsImage} alt="EMS Login" />
      </div>

      {/* Right Section */}
      <div className="login-right-section">
        <div className="sign-up">
          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>

        <div className="login-form-header">
          <h1>Sign In</h1>
          <p>Enter your credentials to access your account.</p>
        </div>

        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          {/* Email */}
          <div className="input-group">
            <label htmlFor="email">Email Address</label>

            <div className="input-wrapper">
              <MailOutline className="input-icon" />

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>
          </div>

          {/* Password */}
          <div className="input-group">
            <label htmlFor="password">Password</label>

            <div className="input-wrapper">
              <LockOutlined className="input-icon" />

              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((previous) => !previous)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>
          </div>

          {/* Options */}
          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" name="rememberMe" />
              <span>Remember me</span>
            </label>

            <button type="button" className="forgot-password">
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? "SIGNING IN..." : "LOGIN"}
          </button>
        </form>
      </div>
    </div>
  );
};
