
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          Pool<span>Manager</span>
        </div>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <a href="#features">Features</a>
          <Link href="/login">Login</Link>
          <Link href="/register" className="nav-button">
            Register Your Business
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            SMART SWIMMING POOL MANAGEMENT
          </span>

          <h1>
            Manage Your Swimming Pool Business
            <span> Smarter & Easier</span>
          </h1>

          <p>
            Manage members, memberships, attendance and payments
            from one simple platform. Spend less time on paperwork
            and more time growing your swimming pool business.
          </p>

          <div className="hero-buttons">
            <Link href="/register" className="primary-button">
              Register Your Business
            </Link>

            <a href="#features" className="secondary-button">
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Everything Your Pool Business Needs</h2>
          <p>
            Simple tools to manage your daily swimming pool operations.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Member Management</h3>
            <p>
              Register members and maintain their personal
              and membership details.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Membership Tracking</h3>
            <p>
              Track membership plans, expiry dates and renewals
              easily.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Attendance Tracking</h3>
            <p>
              Maintain daily attendance records and monitor
              member visits.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Payment Records</h3>
            <p>
              Keep track of membership payments and pending dues.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔔</div>
            <h3>Expiry Reminders</h3>
            <p>
              Stay informed about memberships that are
              approaching expiry.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Business Overview</h3>
            <p>
              Get a clear overview of your members and
              membership activity.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Ready to Simplify Your Pool Management?</h2>
        <p>
          Register your swimming pool business and get started.
        </p>

        <Link href="/register" className="primary-button">
          Get Started
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} PoolManager.
          All rights reserved.
        </p>
      </footer>
    </main>
  );
}
