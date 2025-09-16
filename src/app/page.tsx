"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "./utils/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { CgProfile } from "react-icons/cg";
import cookie from "js-cookie";

interface UsersType {
  email: string;
  name: string;
  role: string;
  user_id: string;
}

interface loginUserType {
  email: string;
  id: string;
}
const DashboardPage = () => {
  const [loginUse, setLoginUser] = useState<loginUserType | null>(null);
  const [users, setUsers] = useState<UsersType[] | null>(null);
  const [currentUserRole, setCurrentUserRole] = useState<string | null>(null);
  const [showProfile, setShowProfile] = useState<boolean>(false);
  const router = useRouter();
  useEffect(() => {
    const role = localStorage.getItem("userRole");
    setCurrentUserRole(role);
  }, []);
  const fetchUserData = async () => {
    const user = await supabase.auth.getUser();
    const id = user.data.user?.id;
    const email = user.data.user?.email;

    if (id && email) setLoginUser({ id, email });
  };

  const allUser = async () => {
    try {
      if (currentUserRole == "admin") {
        const { data, error } = await supabase
          .from("profile")
          .select()
          .neq("role", currentUserRole);
        if (data) {
          setUsers(data);
          console.log(data);
        }
        if (error) console.log(error);
      }
      if (currentUserRole == "user") {
        const user = await supabase.auth.getUser();
        const userId = user?.data?.user?.id;
        const { data, error } = await supabase
          .from("profile")
          .select()
          .eq("user_id", userId);
        if (data) setUsers(data);
        if (error) console.log(error);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUserData();
    allUser();
  }, [currentUserRole]);
  const handleDelete = async (id: string) => {
    console.log(id);

    if (currentUserRole == "admin") {
      const result = window.confirm("Are you sure, use want to delte");
      if (!result) return;
      const { data, error } = await supabase
        .from("profile")
        .delete()
        .eq("user_id", id);
      if (error) {
        console.log("Delete error:", error.message);
      } else {
        console.log("Deleted:", data);
        setUsers(users?.filter((user) => user.user_id !== id) || null);
      }
    } else {
      toast.error("You do not have the authority to delete your own data");
    }
  };

  const handleProfileData = (id: string) => {
    if (currentUserRole == "user") {
      toast.error("You do not have the authority to upadte your own data");
      return;
    }
    localStorage.setItem("profileUseId", id);
    if (id) router.push("/profile");
  };
  const handleLogout = async () => {
    const isLogout = window.confirm("Are you sure , you want to logout");
    if (!isLogout) return;
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.log(error);
    } else {
      toast.done("Logout successfully.");
      router.push("/login");
      localStorage.removeItem("userRole");
      localStorage.removeItem("userInfo");
      cookie.remove("supatoken");
    }
  };
  console.log(showProfile);
  return (
    <div className="flex flex-col items-center bg-[#F4F6F9] ">
      {loginUse?.email ? (
        <div className="w-full ">
          <div className="flex gap-3 py-3 px-10 text-gray-500 justify-between border-b border-b-gray-300 text-lg w-full bg-[#FFFFFF] ">
            <h1 className=" text-base text-center font-bold text-[#006FE6]">
              Welcome {loginUse.email} !!
            </h1>
            <div className="flex gap-2 items-center">
              <button

                className="px-3 py-1 text-nowrap bg-red-400 hover:bg-red-600 text-sm cursor-pointer  text-white rounded-lg"
                onClick={() => handleLogout()}
              >
                Logout
              </button>
              <div>
                {currentUserRole == "admin" && (
                  <div className="flex gap-2 items-center">
                    <div className="relative w-fit cursor-pointer ">
                      <p
                        className="group relative"
                        onClick={() => {
                          setShowProfile((prev) => !prev);
                        }}
                      >
                        <CgProfile size={30} />
                        <p className="text-xs  bg-gray-400 rounded-md text-white hidden group-hover:block  absolute px-3 py-1 top-[40px] right-[-5px] ">
                          profile
                        </p>
                      </p>

                      {showProfile && (
                        <div className="absolute bg-gray-100 rounded-lg shadow p-3 right-[-35px] top-[40px] flex flex-col gap-2 items-center">
                          <button
                            className="px-3 py-2 text-nowrap bg-[#006FE6] text-sm cursor-pointer w-full text-white rounded-lg"
                            onClick={() => handleProfileData(loginUse?.id)}
                          >
                            profile{" "}
                          </button>
                          <button
                            className="px-3 py-2 text-nowrap bg-[#B2BFCD] text-sm cursor-pointer  text-white rounded-lg"
                            onClick={() => router.push("/update-password")}
                          >
                            Chnage password
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <p className="mx-4 my-6 text-gray-700 text-[25px] capitalize font-medium">
            {currentUserRole} Dashboard
          </p>
          <div className="overflow-x-auto rounded-xl shadow-lg bg-white p-5 m-4">
            <table className="min-w-full text-left ">
              <thead className="bg-[#f0f7ff] text-black font-medium">
                <tr>
                  <th className="px-6 py-3 uppercase tracking-wider">Sr.no</th>
                  <th className="px-6 py-3 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {(users || []).map((user, index) => (
                  <tr
                    key={user.user_id}
                    className={`border-b border-gray-100 hover:bg-gray-200 transition-colors duration-200 ${
                      index % 2 === 0 ? "bg-[#F2F2F2]" : "bg-greay-100"
                    }`}
                  >
                    <td className="px-6 py-4">{index + 1}</td>
                    <td className="px-6 py-4">{user.name}</td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4 capitalize">{user.role}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          className="px-3 cursor-pointer py-1 bg-[#006FE6]/80 text-white rounded-md transition-colors"
                          onClick={() => {
                            handleProfileData(user.user_id);
                          }}
                        >
                          Update
                        </button>
                        <button
                          className="px-3 cursor-pointer py-1 bg-red-600/70 hover:bg-red-500 text-white rounded-md transition-colors"
                          onClick={() => handleDelete(user.user_id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <h1
          className="text-2xl text-black cursor-pointer animate-bounce"
          onClick={() => router.push("/login")}
        >
          Please sign in
        </h1>
      )}
    </div>
  );
};

export default DashboardPage;
