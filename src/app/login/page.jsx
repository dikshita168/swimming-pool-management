// This will:
// 1. Authenticate the business email and password using Firebase.
// 2. Get the Firebase UID token.
// 3. Send the token to /api/business-login.
// 4. Verify the business is registered and approved.
// 5. Redirect the owner to /dashboard.
// 6. Display an appropriate error if the business is pending or not found.



"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

import "./login.css";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {

    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      // 1. Authenticate using Firebase
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password
      );

      const user = userCredential.user;

      // 2. Get Firebase ID token
      const idToken = await user.getIdToken();

      // 3. Verify business using our Next.js API
      const response = await fetch("/api/business-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idToken,
        }),
      });

      const result = await response.json();

      // 4. Check business approval and lookup result
      if (!response.ok || !result.success) {

        await signOut(auth);

        setError(
          result.message || "Unable to access your business account."
        );

        return;
      }

      // 5. Business login successful
      console.log("Business Login Successful");
      console.log("Business ID:", result.business.businessId);
      console.log("Business Name:", result.business.businessName);
      console.log("Spreadsheet ID:", result.business.spreadsheetId);

      // 6. Redirect to dashboard
      router.replace("/dashboard");

    } catch (error) {

      console.error("Login error:", error);

      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setError("Invalid email or password.");
      }

      else if (error.code === "auth/too-many-requests") {
        setError("Too many login attempts. Please try again later.");
      }

      else if (error.code === "auth/network-request-failed") {
        setError("Network error. Please check your internet connection.");
      }

      else {
        setError("Something went wrong. Please try again.");
      }

    } finally {

      setLoading(false);

    }

  }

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


            <form onSubmit={handleLogin}>

              <div className="login-form-group">

                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />

              </div>


              <div className="login-form-group">

                <label>Password</label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />

              </div>


              {error && (
                <p className="login-error">
                  {error}
                </p>
              )}


              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Login to Dashboard"}
              </button>

            </form>


            <p className="login-bottom-text">

              Don't have a business account?{" "}

              <Link href="/register">
                Register here
              </Link>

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
