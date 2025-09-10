"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "../utils/supabase/client";
import Link from "next/link";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

const LoginPage = () => {
  const [loginError, setLoginError] = useState<string>("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const router = useRouter();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const authToken = localStorage.getItem("sb-ljxeesotimoumaqfolac-auth-token");
  const data = authToken ? JSON.parse(authToken) : null;

  useEffect(() => {
    const token = data?.access_token;
    if (token) {
      Cookies.set("supatoken", token);
    }
  }, [data]);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });
      console.log(data);
      console.log(error);
      if (data.user?.user_metadata.email_verified) {
        toast.success("User login successfully");
        router.push("/");
      }
      if (error) {
        setLoginError(error.message);
        toast.error(error.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleResend = async () => {
    try {
      const { data, error } = await supabase.auth.resend({
        type: "signup",
        email: formData.email,
      });
      console.log("here is resend ", data);
      console.log(error);
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Please verify email");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Welcome Back</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none text-sm"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none text-sm"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#154D71] text-white py-2 rounded-lg cursor-pointer hover:bg-[#1C6EA4] transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Don’t have an account?{" "}
          <Link
            href="/register"
            className="text-[#154D71] font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>
        {loginError == "Email not confirmed" && (
          <p
            className="text-center text-sm cursor-pointer text-red-500 hover:underline"
            onClick={() => handleResend()}
          >
            Resend email
          </p>
        )}
        <Link href="/auth/forgot-password">
          <p className="text-blue-500 hover:underline text-center mt-2 cursor-pointer text-sm">
            Forgot Password
          </p>
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;
