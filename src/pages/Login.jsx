import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const isFormValid =
    form.email && form.password && Object.values(errors).every((err) => !err);

  const validateField = (name, value) => {
    let error = "";

    if (name === "email") {
      if (!value) error = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        error = "Invalid email format";
    }

    if (name === "password") {
      if (!value) error = "Password is required";
      else if (value.length < 8)
        error = "Password must be at least 8 characters";
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setForm({ ...form, [name]: fieldValue });

    if (name !== "remember") {
      const error = validateField(name, fieldValue);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    Object.keys(form).forEach((key) => {
      if (key !== "remember") {
        const error = validateField(key, form[key]);
        if (error) newErrors[key] = error;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Login Successful ✅");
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

        <div className="space-x-6 text-sm text-gray-600">
          <span className="cursor-pointer hover:text-blue-600">Home</span>
          <span className="cursor-pointer hover:text-blue-600">About</span>
          <span className="cursor-pointer hover:text-blue-600">Support</span>
        </div>
      </div>

      {/* Card */}
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-5 rounded-full">🔒</div>
          </div>

          <h2 className="text-2xl font-bold text-center mb-2">Welcome Back</h2>

          <p className="text-gray-500 text-sm text-center mb-6">
            Manage your EV charging and car services effortlessly.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div className="mb-4">
              <label className="text-sm text-gray-600 mb-1 block">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute top-4 left-3 text-gray-400"
                />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className={`${inputStyle("email")} pl-10`}
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <label className="text-gray-600">Password</label>
                <span className="text-blue-600 cursor-pointer">
                  Forgot password?
                </span>
              </div>

              <div className="relative">
                <Lock
                  size={16}
                  className="absolute top-4 left-3 text-gray-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`${inputStyle("password")} pl-10 pr-10`}
                />
                <div
                  className="absolute top-4 right-3 cursor-pointer text-gray-400"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </div>
              </div>

              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Remember */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
              />
              <span>Remember me for 30 days</span>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl font-medium shadow-md flex justify-center items-center gap-2 ${
                isFormValid
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Sign In
            </button>
          </form>

          <div className="border-t my-6"></div>

          <p className="text-center text-sm text-gray-600">
            Don't have an account yet?{" "}
            <Link to="/Registration" className="text-blue-600">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500 py-6">
        © 2026 EcoCharge & Service. All rights reserved.
        <div className="mt-2 space-x-4">
          <span className="cursor-pointer hover:text-blue-600">
            Privacy Policy
          </span>
          <span className="cursor-pointer hover:text-blue-600">
            Terms of Service
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
