import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../../services/auth.service";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("learner");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await authService.register({
        name,
        email,
        password,
        role,
      });

      if (!response.success || !response.user) {
        setError(response.message || "Registration failed");
        return;
      }

      localStorage.setItem("user", JSON.stringify(response.user));
      navigate("/login");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <style>
        {`
          .register-page {
            min-height: calc(100vh - 140px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          }

          .register-card {
            width: 100%;
            max-width: 460px;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            box-shadow: 0 10px 26px rgba(15, 23, 42, 0.07);
            padding: 1.2rem;
          }

          .register-card h2 {
            margin: 0;
            font-size: 1.35rem;
            color: #0f172a;
          }

          .register-subtext {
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

          .form-input,
          .form-select {
            width: 100%;
            box-sizing: border-box;
            padding: 0.65rem 0.75rem;
            border: 1px solid #cbd5e1;
            border-radius: 10px;
            font-size: 0.92rem;
            color: #0f172a;
            outline: none;
            background: #ffffff;
          }

          .form-input:focus,
          .form-select:focus {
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

          .register-btn {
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

          .register-btn:hover {
            background: #1d4ed8;
          }

          .register-btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }

          .register-login-prompt {
            margin: 1rem 0 0;
            font-size: 0.875rem;
            color: #64748b;
            text-align: center;
            line-height: 1.5;
          }

          .register-login-link {
            border: none;
            background: none;
            padding: 0;
            margin: 0;
            font: inherit;
            font-weight: 600;
            color: #2563eb;
            cursor: pointer;
            text-decoration: underline;
            text-underline-offset: 2px;
          }

          .register-login-link:hover {
            color: #1d4ed8;
          }

          .register-login-link:focus-visible {
            outline: 2px solid #2563eb;
            outline-offset: 2px;
            border-radius: 2px;
          }
        `}
      </style>

      <form className="register-card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <p className="register-subtext">
          Register as a learner or provider to get started.
        </p>

        {error ? <p className="error-text">{error}</p> : null}

        <div className="form-group">
          <label className="form-label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            type="text"
            className="form-input"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
            required
          />
        </div>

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
            placeholder="Create a password"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="role">
            Role
          </label>
          <select
            id="role"
            className="form-select"
            value={role}
            onChange={(event) => setRole(event.target.value)}
          >
            <option value="learner">Learner</option>
            <option value="provider">Provider</option>
          </select>
        </div>

        <button className="register-btn" type="submit" disabled={loading}>
          {loading ? "Creating Account..." : "Register"}
        </button>

        <p className="register-login-prompt">
          Already have an account?{" "}
          <button
            type="button"
            className="register-login-link"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
};

export default Register;
