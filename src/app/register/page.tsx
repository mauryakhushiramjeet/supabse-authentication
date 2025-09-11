"use client";
import Link from "next/link";
import React, { useState } from "react";
import { supabase } from "../utils/supabase/client";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { json } from "stream/consumers";

interface FormData {
  name: string;
  email: string;
  password: string;
  adderss: string;
  phone: string;
}
const Signup = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    adderss: "",
    phone: "",
  });
  const router = useRouter();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) {
        toast.error(authError.message);
        return;
      }
      console.log(authData);

      toast.success(`Please verify email on ${formData.email}`);
      const userInfo = {
        name: formData.name,
        phone: formData.phone,
        address: formData.adderss,
      };
      localStorage.setItem("userInfo", JSON.stringify(userInfo));
      router.push("/login");
    } catch (err) {
      console.error("Unexpected error during signup:", err);
      toast.error("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none  outline-none text-sm"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none  outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <input
              type="text"
              name="adderss"
              value={formData.adderss}
              onChange={handleChange}
              placeholder="Enter your address"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none  outline-none text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none  outline-none text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none  outline-none text-sm"
              required
            />
          </div>

          {/* Confirm Password */}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#154D71] text-white py-2 rounded-lg cursor-pointer hover:bg-[#1C6EA4] transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-[#154D71] font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
