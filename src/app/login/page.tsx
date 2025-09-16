"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "../utils/supabase/client";
import Link from "next/link";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { BiLoaderCircle } from "react-icons/bi";
import { useFormik } from "formik";
import { loginSchemaValidation } from "@/lib/schema/uthenticationSchema";
import Image from "next/image";

const LoginPage = () => {
  const [loginError, setLoginError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const router = useRouter();

  const authToken = localStorage.getItem("sb-ljxeesotimoumaqfolac-auth-token");
  const data = authToken ? JSON.parse(authToken) : null;
  const supabaseToken = data?.access_token;
  const initialValues = {
    email: "",
    password: "",
  };
  const { handleSubmit, handleChange, values, touched, errors, handleBlur } =
    useFormik({
      initialValues,
      validationSchema: loginSchemaValidation,
      onSubmit: async (value) => {
        try {
          setIsLoading(true);
          console.log(value);
          const { data, error } = await supabase.auth.signInWithPassword({
            email: value.email,
            password: values.password,
          });

          if (error) {
            toast.error(error.message);
            setIsLoading(false);
            console.log(error.message)
            setLoginError(error.message)
            return;
          }
          const userDetail = localStorage.getItem("userInfo");
          const UserInfo = userDetail ? JSON.parse(userDetail) : null;
          if (data.user?.user_metadata.email_verified) {
            const { data: isProdileExist } = await supabase
              .from("profile")
              .select("*")
              .eq("user_id", data.user.id)
              .single();
            localStorage.setItem("userRole", isProdileExist?.role);

            if (!isProdileExist) {
              const { data: profileData, error: profileError } = await supabase
                .from("profile")
                .insert({
                  user_id: data?.user?.id,
                  name: UserInfo.name,
                  address: UserInfo.address,
                  phone: UserInfo.phone,
                  email: value.email,
                })
                .select();

              if (profileError) {
                toast.error(profileError.message);
                return;
              } else {
                console.log("Profile saved successfully:", profileData);
                const userWithRole = profileData.find((user) => user.role);
                localStorage.setItem("userRole", userWithRole.role);
              }
            }
            Cookies.set("supatoken", supabaseToken);
            toast.success("User login successfully");
            setIsLoading(false);
            router.push("/");
          } else {
            setLoginError("Email not confirmed");
            toast.error("Please verify email");
            setIsLoading(false);
            return;
          }
        } catch (error) {
          console.log(error);
        }
      },
    });

  const handleResend = async () => {
    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: values.email,
      });

      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Email sended  on you mail please verify");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-form bg-center py-10">
      <div className="flex static z-10 shadow">
        <Image
          src="/images/cloud2.jpg"
          height={400}
          width={350}
          alt="signup image"
          className="opacity-50 h-[400px]"
        />
        <div className="bg-white p-8 w-96">
          <h2 className="text-2xl font-bold text-center mb-6 text-[#154D71] ">Welcome Back</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                onBlur={handleBlur}
                value={values.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none text-sm"
              />
              {touched.email && errors.email && (
                <p className="mt-1 text-sm text-red-700">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={values.password}
                onBlur={handleBlur}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full p-2 border border-[#3185b9] rounded-lg focus:outline-none text-sm"
              />
              {touched.password && errors.password && (
                <p className="mt-1 text-sm text-red-700">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-[#154D71] flex items-center text-center justify-center text-white py-2 rounded-lg cursor-pointer hover:bg-[#1C6EA4] transition"
            >
              {isLoading ? (
                <span className="animate-spin">
                  <BiLoaderCircle size={30} />
                </span>
              ) : (
                <span>Login</span>
              )}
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
    </div>
  );
};

export default LoginPage;
