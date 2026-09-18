import emsImage from "../../assets/ems2.png";
import "./Login.css";
import EyeIcon from "@mui/icons-material/RemoveRedEye";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
    navigate("/");
  }
  return (
    <div className="login-container">
      <div className="login-left-section">
        <img src={emsImage} alt="Login"  />
      </div>

      <div className="login-right-section">
        <div className="sign-up">
          <p>Don't have an account? <a href="/signup">Sign Up</a></p>
        </div>
        <div className="login-form-header">
          <h1>Sign In</h1>
          <p>Enter your credentials to access your account.</p>
        </div>

        <form>
          {/* =================================
                  EMAIL
              ================================= */}

          <div className="input-group">
            <label htmlFor="email">Email Address</label>

            <div className="input-wrapper">
              <span className="input-icon">✉</span>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          {/* =================================
                  PASSWORD
              ================================= */}

          <div className="input-group">
            <label htmlFor="password">Password</label>

            <div className="input-wrapper">
              <span className="input-icon">🔒</span>

              <input
                id="password"
                name="password"
                placeholder="Enter your password"
                required
              />

              <button type="button" className="password-toggle">
                <EyeIcon />
              </button>
            </div>
            
          </div>

          {/* =================================
                  OPTIONS
              ================================= */}

          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" />

              <span>Remember me</span>
            </label>

            <button type="button" className="forgot-password">
              Forgot Password?
            </button>
          </div>

          {/* =================================
                  LOGIN BUTTON
              ================================= */}

          <button type="submit" className="login-button" onClick={handleLogin}>
            LOGIN
          </button>

        </form>
      </div>
    </div>
  );
};
