
"use client";

import Link from "next/link";
import "./register.css";

export default function RegisterPage() {

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      businessName: formData.get("businessName"),
      ownerName: formData.get("ownerName"),
      email: formData.get("email"),
      password: formData.get("password"),
      phone: formData.get("phone"),
      address: formData.get("address"),
    };

    try {
        const response = await fetch("/api/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        // Read response as text first
        const responseText = await response.text();

        console.log("API Status:", response.status);
        console.log("API Raw Response:", responseText);

        // Parse JSON safely
        let result;

        try {
          result = JSON.parse(responseText);
        } catch {
          throw new Error(
            `API returned invalid or empty response. Status: ${response.status}`
          );
        }

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || result.error || "Registration failed"
          );
        }

        console.log("Registration successful:", result);

        alert(`Registration successful! ID: ${result.businessId}`);

        form.reset();

      } catch (error) {
        console.error("Registration error:", error);
        alert(error.message);
      }
    }
  

  return (
    <main className="register-page">
      <div className="register-container">

        <div className="register-info">
          <Link href="/" className="register-logo">
            Pool<span>Manager</span>
          </Link>

          <div className="register-info-content">
            <span className="register-tag">JOIN POOLMANAGER</span>

            <h1>
              Manage Your Swimming Pool Business Smarter.
            </h1>

            <p>
              Bring your members, memberships, attendance and
              payment records together in one place.
            </p>

            <ul>
              <li>✓ Easy member management</li>
              <li>✓ Membership expiry tracking</li>
              <li>✓ Attendance and payment records</li>
              <li>✓ Your own business dashboard</li>
            </ul>
          </div>

          <p className="register-footer-text">
            © 2026 PoolManager
          </p>
        </div>

        <div className="register-form-section">
          <div className="register-form-box">

            <h2>Register Your Business</h2>

            <p className="form-subtitle">
              Enter your details to request business registration.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Business Name</label>
                <input
                  type="text"
                  name="businessName"
                  placeholder="Enter swimming pool name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Owner Name</label>
                <input
                  type="text"
                  name="ownerName"
                  placeholder="Enter owner name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  minLength={8}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  required
                />
              </div>

              <div className="form-group">
                <label>Business Address</label>
                <textarea
                  name="address"
                  placeholder="Enter complete business address"
                  rows="3"
                  required
                />
              </div>

              <button
                type="submit"
                className="register-submit"
              >
                Submit Registration
              </button>

            </form>

            <p className="form-bottom-text">
              Already registered?{" "}
              <Link href="/login">Login here</Link>
            </p>

            <p className="approval-note">
              Your registration will remain pending until
              approved by the PoolManager administrator.
            </p>

          </div>
        </div>

      </div>
    </main>
  );
}
