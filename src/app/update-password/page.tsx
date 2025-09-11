"use client";
import React, { useState } from "react";
import { supabase } from "../utils/supabase/client";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const UpdatePasswordUI = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();
  const handleUpdate = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    const { data, error } = await supabase.auth.updateUser({
      password: password,
    });
    if (error) {
      toast.error(error.message);
    } else {
      console.log(data);
      toast.success("Password updated successfully");
      router.push("/");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Update Password</h2>

        {/* Password Input */}
        <div className="mb-3">
          <input
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Confirm Password Input */}
        <div className="mb-4">
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Update Button */}
        <button
          onClick={handleUpdate}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Update
        </button>
      </div>
    </div>
  );
};

export default UpdatePasswordUI;
