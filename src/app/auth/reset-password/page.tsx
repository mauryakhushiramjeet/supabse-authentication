"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { supabase } from "../../utils/supabase/client";
import { toast } from "react-toastify";
import { BiLoaderCircle } from "react-icons/bi";
import { useFormik } from "formik";
import { resetPasswordSchemaValidation } from "@/lib/schema/uthenticationSchema";
import Image from "next/image";

const ResetPassword = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const router = useRouter();

  interface InitialvalueType {
    password: string;
    confirmPassword: string;
  }
  const initialValues: InitialvalueType = {
    password: "",
    confirmPassword: "",
  };
  const { handleChange, handleSubmit, values, errors, touched, handleBlur } =
    useFormik({
      initialValues,
      validationSchema: resetPasswordSchemaValidation,
      onSubmit: async (value) => {
        setIsLoading(true);
        console.log("vallue is here", value);
        if (value.confirmPassword != value.password) {
          toast.error("Password not matched");
          setIsLoading(false);
          return;
        }
        try {
          const { data, error } = await supabase.auth.updateUser({
            password: value.password,
          });
          if (error) {
            console.log(error);
            toast.error(error.message);
            setIsLoading(false);
          } else {
            toast.success("Password updated successfully!");
            router.push("/login");
            console.log(data);
            setIsLoading(false);
          }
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
      <div className="bg-white p-8  w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Reset Password</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              New Password
            </label>
            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter new password"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none text-sm"
            />
            {touched.password && errors.password && (
              <p className="text-sm text-red-700">{errors.password}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type="password"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Confirm new password"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none text-sm"
            />
            {touched.confirmPassword && errors.password && (
              <p className="text-sm text-red-700">{errors.confirmPassword}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center bg-[#154D71] text-white py-2 rounded-lg cursor-pointer hover:bg-[#1C6EA4] transition"
          >
            {isLoading ? (
              <span className="animate-spin">
                <BiLoaderCircle size={30} />
              </span>
            ) : (
              <span> Update Password</span>
            )}
          </button>
        </form>
      </div>
       </div>
    </div>
  );
};

export default ResetPassword;
