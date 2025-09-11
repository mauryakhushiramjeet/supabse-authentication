"use client";

import { supabase } from "@/app/utils/supabase/client";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { toast } from "react-toastify";

const EmailConfirmPage = () => {
  const router = useRouter();
  const verifyEmail = async () => {
    const params = new URLSearchParams(window.location.search);
    const token_hash = params.get("token_hash");
    if (token_hash) {
      const { data, error } = await supabase.auth.verifyOtp({
        type: "signup",
        token_hash,
      });
      // console.log("token is here", token_hash);

      // console.log(data);
      if (error) {
        console.log("verificatio error", error.message);
        toast.error(error.message);
      } else {
        toast.success("email verified .");
        router.push("/login");
      }
    }
  };
  useEffect(() => {
    verifyEmail();
  }, []);
  return (
    <div className="flex justify-center items-center h-screen text-3xl">
      Verify you email
    </div>
  );
};

export default EmailConfirmPage;
