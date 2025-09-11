"use client";
import React, { FormEvent, useState } from "react";
import { supabase } from "../../utils/supabase/client";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const [email, setEmail] = useState<string>("");
  const handleReset = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: "http://localhost:3000/auth/reset-password",
      });
      toast.success("Please verify email for password")
      console.log("forgot password error is :", error);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Forgot Password</h2>
        <form onSubmit={handleReset} className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border border-[#3185b9] rounded-lg"
            required
          />
          <button
            type="submit"
            className="w-full cursor-pointer bg-[#154D71] text-white py-2 rounded-lg hover:bg-[#1C6EA4]"
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
// sb-ljxeesotimoumaqfolac-auth-token