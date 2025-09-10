"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "./utils/supabase/client";
import { useRouter } from "next/navigation";

const DashboardPage = () => {
  const [email, setEmail] = useState<string | null>("");
  const router = useRouter();
  const fetchUserData = async () => {
    const user = await supabase.auth.getUser();
    console.log(user);
    console.log(user?.data?.user?.email);
    if (user) {
      setEmail(user?.data?.user?.email || null);
    }
  };
  useEffect(() => {
    fetchUserData();
  }, []);
  return (
    <div className="flex h-screen items-center justify-center">
      {email ? (
        <h1 className="text-white p-5 text-base border white rounded-2xl text-bold bg-pink-400">
          {" "}
          Welcom {email} !!
        </h1>
      ) : (
        <h1
          className="text-2xl text-black cursor-pointer animate-bounce"
          onClick={() => router.push("/login")}
        >
          Please signin
        </h1>
      )}
    </div>
  );
};

export default DashboardPage;

