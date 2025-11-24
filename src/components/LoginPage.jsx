import React, { useState } from "react";

const DEMO_EMAIL = import.meta.env.VITE_DEMO_EMAIL || "admin@example.com";
const DEMO_PASSWORD = import.meta.env.VITE_DEMO_PASSWORD || "password123";

const LoginPage = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setSubmitting(true);

    // Simulate async login (could be replaced with real API later)
    setTimeout(() => {
      if (
        email.trim().toLowerCase() === DEMO_EMAIL.toLowerCase() &&
        password.trim() === DEMO_PASSWORD
      ) {
        const fakeToken = "demo-static-token";

        // Persist token so axiosClient and page refresh both work
        try {
          localStorage.setItem("auth_token", fakeToken);
          onLoginSuccess?.(fakeToken);
        } catch (error) {
          console.warn("Failed to save auth token:", error);
          setError("Login failed. Please try again.");
        }
      } else {
        setError("Invalid email or password.");
      }
      setSubmitting(false);
    }, 500);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2 className="auth-title">Sign in</h2>
        {import.meta.env.DEV && (
          <p className="auth-subtitle">
            Use the demo credentials:{" "}
            <code>{DEMO_EMAIL}</code> / <code>{DEMO_PASSWORD}</code>
          </p>
        )}

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="auth-field">
            <span className="auth-label">Email</span>
            <input
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
            />
          </label>

          <label className="auth-field">
            <span className="auth-label">Password</span>
            <input
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
            />
          </label>

          <button
            type="submit"
            className="auth-button"
            disabled={submitting}
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default React.memo(LoginPage);
