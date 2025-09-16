"use client";
import Link from "next/link";
import React, { useState } from "react";
import { supabase } from "../utils/supabase/client";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { BiLoaderCircle } from "react-icons/bi";
import { useFormik } from "formik";
import { signupSchemaValidation } from "@/lib/schema/uthenticationSchema";
import Image from "next/image";

export interface values {
  name: string;
  email: string;
  password: string;
  adderss: string;
  phone: string;
}
const Signup = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const router = useRouter();

  const initialValues: values = {
    name: "",
    email: "",
    password: "",
    adderss: "",
    phone: "",
  };
  const { handleSubmit, errors, touched, values, handleChange, handleBlur } =
    useFormik({
      initialValues,
      validationSchema: signupSchemaValidation,
      onSubmit: async (value) => {
        setIsLoading(true);

        try {
          const { data: authData, error: authError } =
            await supabase.auth.signUp({
              email: value.email,
              password: value.password,
            });

          if (authError) {
            toast.error(authError.message);
            setIsLoading(false);
            return;
          }
          console.log(authData);

          toast.success(`Please verify email on ${value.email}`);
          const userInfo = {
            name: value.name,
            phone: value.phone,
            address: value.adderss,
          };
          localStorage.setItem("userInfo", JSON.stringify(userInfo));
          router.push("/login");
          setIsLoading(false);
        } catch (err) {
          console.error("Unexpected error during signup:", err);
          toast.error("Something went wrong. Please try again later.");
          setIsLoading(false);
        }
      },
    });


  return (
    <div className="flex items-center justify-center min-h-screen bg-form bg-center py-2 ">
     <div className="flex static z-10 shadow">
      <Image src="/images/flower.jpg" height={400} width={400} alt="signup image" className="opacity-60"/>
       <div className=" px-8 py-3 w-96 bg-gray-100 ">
        <h2 className="text-2xl font-bold text-center mb-3 text-[#154D71] ">Create Account</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={values.name}
              onBlur={handleBlur}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none  outline-none text-sm"
            />
            {touched.name && errors.name && (
              <p className=" text-sm text-red-700">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={values.email}
              onBlur={handleBlur}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none  outline-none text-sm"
            />
            {touched.email && errors.email && (
              <p className="text-sm text-red-700">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <input
              type="text"
              name="adderss"
              value={values.adderss}
              onBlur={handleBlur}
              onChange={handleChange}
              placeholder="Enter your address"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none  outline-none text-sm"
            />
            {touched.adderss && errors.adderss && (
              <p className="text-sm text-red-700">{errors.adderss}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              type="text"
              name="phone"
              value={values.phone}
              onBlur={handleBlur}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none  outline-none text-sm"
            />
            {touched.phone && errors.phone && (
              <p className=" text-sm text-red-700">{errors.phone}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter password"
              className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none  outline-none text-sm"
            />
            {touched.password && errors.password && (
              <p className="text-sm text-red-700">{errors.password}</p>
            )}
          </div>

          <button
          disabled={isLoading}
            type="submit"
            className="w-full bg-[#154D71] flex items-center justify-center text-white py-2 rounded-lg cursor-pointer hover:bg-[#1C6EA4] transition"
          >
            {isLoading ? (
              <span className="animate-spin">
                <BiLoaderCircle size={30} />
              </span>
            ) : (
              <span>SignUp</span>
            )}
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
    </div>
  );
};

export default Signup;
