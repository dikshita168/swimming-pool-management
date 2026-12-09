
import Link from "next/link";
import "./dashboard.css";

const stats = [
  {
    icon: "👥",
    title: "Total Members",
    value: "248",
    note: "All registered members",
  },
  {
    icon: "🏊",
    title: "Active Memberships",
    value: "186",
    note: "Currently active plans",
  },
  {
    icon: "⏰",
    title: "Expiring Soon",
    value: "12",
    note: "Expiring in next 7 days",
  },
  {
    icon: "💰",
    title: "Monthly Revenue",
    value: "₹45,000",
    note: "Demo monthly collection",
  },
];

const members = [
  {
    id: 1,
    name: "Rahul Sharma",
    phone: "9876543210",
    plan: "Monthly",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Patil",
    phone: "9876543211",
    plan: "Quarterly",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Verma",
    phone: "9876543212",
    plan: "Monthly",
    status: "Pending",
  },
  {
    id: 4,
    name: "Sneha Joshi",
    phone: "9876543213",
    plan: "Yearly",
    status: "Active",
  },
];

const expiringMembers = [
  {
    name: "Rohit Kulkarni",
    plan: "Monthly",
    expiry: "12 Dec 2026",
  },
  {
    name: "Neha Shah",
    plan: "Quarterly",
    expiry: "14 Dec 2026",
  },
  {
    name: "Karan Mehta",
    plan: "Monthly",
    expiry: "15 Dec 2026",
  },
];

const menuItems = [
  { icon: "📊", label: "Overview", href: "#overview" },
  { icon: "👥", label: "Members", href: "#members" },
  { icon: "📋", label: "Memberships", href: "#memberships" },
  { icon: "🕒", label: "Attendance", href: "#attendance" },
  { icon: "💳", label: "Payments", href: "#payments" },
  { icon: "📈", label: "Reports", href: "#reports" },
  { icon: "⚙️", label: "Settings", href: "#settings" },
];

export default function DashboardPage() {
  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <Link href="/" className="dashboard-logo">
          Pool<span>Manager</span>
        </Link>

        <div className="sidebar-business">
          <div className="business-avatar">SP</div>
          <div>
            <h4>Sunrise Pool</h4>
            <p>Business Account</p>
          </div>
        </div>

        <p className="sidebar-heading">MENU</p>

        <nav className="sidebar-menu">
          {menuItems.map((item, index) => (
            <a
              href={item.href}
              key={item.label}
              className={`sidebar-link ${
                index === 0 ? "active" : ""
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="support-card">
            <h4>Need Help?</h4>
            <p>Contact our support team for assistance.</p>
            <a href="mailto:support@example.com">
              Contact Support
            </a>
          </div>

          <Link href="/login" className="logout-link">
            <span>↪</span> Logout
          </Link>
        </div>
      </aside>

      {/* Main Dashboard */}
      <div className="dashboard-main">

        {/* Navbar */}
        <header className="dashboard-navbar">
          <div className="navbar-title">
            <h2>Dashboard</h2>
            <p>Welcome back! Here's your business overview.</p>
          </div>

          <div className="navbar-actions">
            <input
              type="search"
              placeholder="Search members..."
              className="dashboard-search"
            />

            <button className="notification-button" aria-label="Notifications">
              🔔
              <span className="notification-dot"></span>
            </button>

            <div className="navbar-profile">
              <div className="profile-avatar">SP</div>
              <div>
                <h4>Sunrise Pool</h4>
                <p>Business Owner</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="dashboard-content" id="overview">

          <div className="dashboard-welcome">
            <div>
              <h1>Business Overview</h1>
              <p>Here is what's happening with your swimming pool today.</p>
            </div>

            <span className="dashboard-date">
              December 2026
            </span>
          </div>

          {/* Statistics */}
          <section className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.title}>
                <div className="stat-card-top">
                  <div className="stat-icon">{stat.icon}</div>
                  <span className="stat-menu">•••</span>
                </div>

                <p className="stat-title">{stat.title}</p>
                <h2>{stat.value}</h2>
                <p className="stat-note">{stat.note}</p>
              </div>
            ))}
          </section>

          {/* Quick Actions */}
          <section className="dashboard-section">
            <div className="section-title">
              <div>
                <h2>Quick Actions</h2>
                <p>Manage your daily pool operations.</p>
              </div>
            </div>

            <div className="quick-actions">
              <a href="#members" className="quick-action-card">
                <span>➕</span>
                <div>
                  <h3>Add New Member</h3>
                  <p>Register a new swimmer</p>
                </div>
              </a>

              <a href="#attendance" className="quick-action-card">
                <span>🕒</span>
                <div>
                  <h3>Mark Attendance</h3>
                  <p>Record member visits</p>
                </div>
              </a>

              <a href="#payments" className="quick-action-card">
                <span>💳</span>
                <div>
                  <h3>Record Payment</h3>
                  <p>Update payment records</p>
                </div>
              </a>
            </div>
          </section>

          {/* Members and Expiry */}
          <section className="dashboard-bottom-grid">

            <div className="dashboard-panel" id="members">
              <div className="panel-header">
                <div>
                  <h2>Recent Members</h2>
                  <p>Recently registered swimmers</p>
                </div>
                <a href="#members">View All</a>
              </div>

              <div className="table-wrapper">
                <table className="members-table">
                  <thead>
                    <tr>
                      <th>Member</th>
                      <th>Phone</th>
                      <th>Plan</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {members.map((member) => (
                      <tr key={member.id}>
                        <td className="member-name">{member.name}</td>
                        <td>{member.phone}</td>
                        <td>{member.plan}</td>
                        <td>
                          <span
                            className={`status-badge ${
                              member.status === "Active"
                                ? "status-active"
                                : "status-pending"
                            }`}
                          >
                            {member.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="dashboard-panel" id="memberships">
              <div className="panel-header">
                <div>
                  <h2>Expiring Memberships</h2>
                  <p>Upcoming membership expiry</p>
                </div>
                <a href="#memberships">View All</a>
              </div>

              <div className="expiry-list">
                {expiringMembers.map((member) => (
                  <div className="expiry-item" key={member.name}>
                    <div className="expiry-avatar">
                      {member.name.charAt(0)}
                    </div>

                    <div className="expiry-member-info">
                      <h4>{member.name}</h4>
                      <p>{member.plan} Plan</p>
                    </div>

                    <div className="expiry-date">
                      <span>{member.expiry}</span>
                      <small>Expiry date</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </section>

          {/* Other feature sections to be implemented */}
          <div className="coming-soon" id="attendance">
            <span>🕒</span>
            <div>
              <h3>Attendance Management</h3>
              <p>Daily attendance tracking will be available here.</p>
            </div>
          </div>

          <div className="coming-soon" id="payments">
            <span>💳</span>
            <div>
              <h3>Payment Management</h3>
              <p>Payment history and pending dues will be available here.</p>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
