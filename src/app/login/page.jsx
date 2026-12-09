
import Link from "next/link";
import "./login.css";

export default function LoginPage() {
  return (
    <main className="login-page">
      <div className="login-container">

        <div className="login-brand">
          <Link href="/" className="login-logo">
            Pool<span>Manager</span>
          </Link>

          <div className="login-brand-content">
            <h1>Welcome Back!</h1>
            <p>
              Manage your swimming pool business from one
              simple dashboard.
            </p>
          </div>

          <p className="login-footer">
            © 2026 PoolManager
          </p>
        </div>

        <div className="login-form-section">
          <div className="login-form-box">

            <h2>Business Login</h2>
            <p className="login-subtitle">
              Sign in to access your business dashboard.
            </p>

            <form>
              <div className="login-form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your registered email"
                  required
                />
              </div>

              <div className="login-form-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button type="submit" className="login-submit">
                Login to Dashboard
              </button>
            </form>

            <p className="login-bottom-text">
              Don't have a business account?{" "}
              <Link href="/register">Register here</Link>
            </p>

            <Link href="/" className="back-home">
              ← Back to Home
            </Link>

          </div>
        </div>

      </div>
    </main>
  );
}
