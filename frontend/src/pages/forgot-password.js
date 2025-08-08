// src/pages/forgot-password.js
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError("Please enter your email or registration number.");
      return;
    }

    setError("");
    setMessage("If this account exists, a password reset link has been sent.");
    console.log("Password reset requested for:", email);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">
            Forgot Password
          </h2>
          {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
          {message && <p className="text-green-700 text-sm mb-4">{message}</p>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email or Reg Number
              </label>
              <input
                type="text"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-600 focus:border-green-600"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your registered email or reg number"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-700 text-white py-2 px-4 rounded hover:bg-green-800 transition"
            >
              Send Reset Link
            </button>

            <div className="text-center mt-4">
              <Link
                href="/reset-password"
                className="text-sm text-green-700 hover:underline font-medium"
              >
                Already have a reset link? Reset it here
              </Link>
            </div>
          </form>

          <p className="mt-6 text-sm text-center text-gray-600">
            Remember your password?{' '}
            <Link href="/login" className="text-green-700 hover:underline">
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
