import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/auth.service";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await authService.login(email, password);

      if (!response.success || !response.user) {
        setError(response.message || "Login failed");
        return;
      }

      localStorage.setItem("user", JSON.stringify(response.user));
      const { role } = response.user;

      if (role === "learner") {
        navigate("/browse");
        return;
      }

      if (role === "provider") {
        navigate("/provider/dashboard");
        return;
      }

      if (role === "admin") {
        navigate("/admin/dashboard");
        return;
      }

      setError("Unknown user role");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <style>
        {`
          .login-page {
            min-height: calc(100vh - 140px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          }

          .login-card {
            width: 100%;
            max-width: 420px;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            box-shadow: 0 10px 26px rgba(15, 23, 42, 0.07);
            padding: 1.2rem;
          }

          .login-card h2 {
            margin: 0;
            font-size: 1.35rem;
            color: #0f172a;
          }

          .login-subtext {
            margin: 0.45rem 0 1rem;
            color: #64748b;
            font-size: 0.9rem;
          }

          .form-group {
            margin-bottom: 0.9rem;
          }

          .form-label {
            display: inline-block;
            margin-bottom: 0.4rem;
            color: #334155;
            font-weight: 600;
            font-size: 0.9rem;
          }

          .form-input {
            width: 100%;
            box-sizing: border-box;
            padding: 0.65rem 0.75rem;
            border: 1px solid #cbd5e1;
            border-radius: 10px;
            font-size: 0.92rem;
            color: #0f172a;
            outline: none;
          }

          .form-input:focus {
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
          }

          .error-text {
            margin: 0 0 0.8rem;
            font-size: 0.85rem;
            color: #b91c1c;
            background: #fee2e2;
            border: 1px solid #fecaca;
            border-radius: 8px;
            padding: 0.5rem 0.65rem;
          }

          .login-btn {
            width: 100%;
            border: none;
            border-radius: 10px;
            padding: 0.68rem 0.9rem;
            background: #2563eb;
            color: #ffffff;
            font-size: 0.92rem;
            font-weight: 600;
            cursor: pointer;
          }

          .login-btn:hover {
            background: #1d4ed8;
          }

          .login-btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }

          .register-link-wrap {
            margin-top: 0.85rem;
            text-align: center;
            font-size: 0.9rem;
            color: #475569;
          }

          .register-link {
            color: #2563eb;
            font-weight: 600;
            text-decoration: none;
          }

          .register-link:hover {
            text-decoration: underline;
          }
        `}
      </style>

      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <p className="login-subtext">Sign in to continue your learning journey.</p>

        {error ? <p className="error-text">{error}</p> : null}

        <div className="form-group">
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="form-input"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="form-input"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        <button className="login-btn" type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="register-link-wrap">
          Don't have an account?{" "}
          <Link className="register-link" to="/register">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
