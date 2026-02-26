import React, { useState } from "react";
import { User, Mail, Phone, Lock, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});

  // Validation Function
  const validateField = (name, value) => {
    let error = "";

    if (name === "fullName") {
      if (!value) error = "Full name is required";
      else if (!/^[A-Z][a-zA-Z\s]*$/.test(value))
        error = "First letter must be capital and only letters allowed";
    }

    if (name === "email") {
      if (!value) error = "Email is required";
      else if (value.length < 8) error = "Email must be at least 8 characters";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        error = "Invalid email format";
    }

    if (name === "phone") {
      if (!value) error = "Phone number is required";
      else if (!/^[0-9+\-\s()]+$/.test(value)) error = "Invalid phone number";
    }

    if (name === "password") {
      if (!value) error = "Password is required";
      else if (value.length < 8)
        error = "Password must be at least 8 characters";
    }

    if (name === "confirmPassword") {
      if (value !== form.password) error = "Passwords do not match";
    }

    if (name === "agree") {
      if (!value) error = "You must accept terms";
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setForm({ ...form, [name]: fieldValue });

    const error = validateField(name, fieldValue);
    setErrors({ ...errors, [name]: error });
  };

  const isFormValid =
    form.fullName &&
    form.email &&
    form.phone &&
    form.password &&
    form.confirmPassword &&
    form.agree &&
    Object.values(errors).every((err) => !err);

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    Object.keys(form).forEach((key) => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Form Submitted Successfully ✅");
    }
  };

  const inputStyle = (field) =>
    `w-full border ${
      errors[field] ? "border-red-500" : "border-gray-200"
    } rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500`;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 text-white p-2 rounded-lg">⚡</div>
          <h1 className="font-semibold text-lg">EcoCharge & Service</h1>
        </div>
      </div>

      {/* Card */}
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">
          {/* Image */}
          <div
            className="h-48 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop')",
            }}
          ></div>

          <div className="p-8">
            <h2 className="text-2xl font-bold mb-2">Create an Account</h2>
            <p className="text-gray-500 text-sm mb-6">
              Join the future of EV charging and car maintenance today.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              {/* Full Name */}
              <div className="mb-4">
                <label className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                  <User size={16} /> Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={inputStyle("fullName")}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                    <Mail size={16} /> Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={inputStyle("email")}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                    <Phone size={16} /> Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className={inputStyle("phone")}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Password */}
              <div className="mb-4">
                <label className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                  <Lock size={16} /> Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={inputStyle("password")}
                />
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="mb-4">
                <label className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                  <RotateCcw size={16} /> Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={inputStyle("confirmPassword")}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Checkbox */}
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <input
                  type="checkbox"
                  name="agree"
                  checked={form.agree}
                  onChange={handleChange}
                />
                <span>
                  I agree to the{" "}
                  <span className="text-blue-600 cursor-pointer">
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span className="text-blue-600 cursor-pointer">
                    Privacy Policy
                  </span>
                </span>
              </div>
              {errors.agree && (
                <p className="text-red-500 text-xs mb-4">{errors.agree}</p>
              )}

              {/* Button */}
              <button
                type="submit"
                disabled={!isFormValid}
                className={`w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl font-medium shadow-md ${
                  isFormValid
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                Create Account
              </button>
            </form>

            <p className="text-center tex t-sm text-gray-500 mt-6">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 cursor-pointer">
                Log in here
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500 py-6">
        © 2026 EcoCharge & Service. All rights reserved.
        <div className="mt-2 space-x-4">
          <span className="hover:text-blue-600 cursor-pointer">
            Help Center
          </span>
          <span className="hover:text-blue-600 cursor-pointer">Status</span>
          <span className="hover:text-blue-600 cursor-pointer">
            Contact Support
          </span>
        </div>
      </div>
    </div>
  );
};

export default Register;
