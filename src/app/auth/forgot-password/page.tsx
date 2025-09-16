"use client";
import React, { FormEvent, useState } from "react";
import { supabase } from "../../utils/supabase/client";
import { toast } from "react-toastify";
import { BiLoaderCircle } from "react-icons/bi";
import { useFormik } from "formik";
import { forgotPasswordSchemaValidation } from "@/lib/schema/uthenticationSchema";
import Image from "next/image";

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const initialValues = {
    email: "",
  };
  const { handleSubmit, handleChange, values, touched, errors, handleBlur } =
    useFormik({
      initialValues,
      validationSchema: forgotPasswordSchemaValidation,
      onSubmit: async (value, action) => {
        console.log(value);
        try {
          setIsLoading(true);
          const { error } = await supabase.auth.resetPasswordForEmail(
            value.email,
            {
              redirectTo: "http://localhost:3000/auth/reset-password",
            }
          );
          if (error) {
            setIsLoading(false);
            toast.error(error.message);
            return;
          }
          toast.success("Please verify email for password");
          setIsLoading(false);
          action.resetForm();
        } catch (error) {
          console.log(error);
          setIsLoading(false);
        }
      },
    });
 
  return (
    <div className="flex items-center justify-center min-h-screen bg-form bg-center py-10">
      <div className="flex static z-10 shadow">
              <Image
                src="/images/nature.jpg"
                height={400}
                width={350}
                alt="signup image"
                className="opacity-85 h-[320px]"
              />
      <div className="bg-gray-100 p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6 text-[#154D71]">Forgot Password</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            value={values.email}
            onBlur={handleBlur}
            onChange={handleChange}
            className="w-full p-2 border border-[#3185b9] rounded-lg"
          />
          {touched.email && errors.email && (
            <p className="text-sm text-red-700">{errors.email}</p>
          )}
          <button
            type="submit"
            className="w-full flex items-center justify-center cursor-pointer bg-[#154D71] text-white py-2 rounded-lg hover:bg-[#1C6EA4]"
          >
            {isLoading ? (
              <span className="animate-spin">
                <BiLoaderCircle size={30} />
              </span>
            ) : (
              <span>Send Reset Link</span>
            )}
          </button>
        </form>
      </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
// sb-ljxeesotimoumaqfolac-auth-token
