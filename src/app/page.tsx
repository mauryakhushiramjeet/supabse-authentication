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
        if (data) setUsers(data);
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
  }, []);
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
  const updatePassord = () => {};
  return (
    <div className="flex flex-col items-center my-10 px-4">
      {loginUse?.email ? (
        <div className="w-full max-w-5xl">
          <div className="flex w-full gap-3 items-center my-5">
            <h1 className="text-white text-lg w-full font-semibold px-6 py-3  rounded-xl bg-pink-500 text-center">
              Welcome {loginUse.email} !!
            </h1>
            {currentUserRole == "admin" && (
              <div className="flex gap-2 items-center">
                <div
                  className="relative w-fit cursor-pointer group hover"
                  onClick={() => {
                    handleProfileData(loginUse?.id);
                  }}
                >
                  <CgProfile size={30} />
                  <p className="text-sm bg-gray-500 rounded-md text-white hidden group-hover:block absolute px-2 py-1 top-[-30px]">
                    profile
                  </p>
                </div>
                <button
                  className="px-3 py-2 text-nowrap bg-green-600 text-sm cursor-pointer  text-white rounded-lg"
                  onClick={() => router.push("/update-password")}
                >
                  Chnage password
                </button>
              </div>
            )}
            <button
              className="px-3 py-2 bg-red-600 text-sm cursor-pointer  text-white rounded-lg"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl shadow-lg bg-gray-800">
            <table className="min-w-full text-left text-gray-200">
              <thead className="bg-gray-900">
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
                    className={`border-b border-gray-700 hover:bg-gray-700 transition-colors duration-200 ${
                      index % 2 === 0 ? "bg-gray-800" : "bg-gray-900"
                    }`}
                  >
                    <td className="px-6 py-4">{index + 1}</td>
                    <td className="px-6 py-4">{user.name}</td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4 capitalize">{user.role}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          className="px-3 cursor-pointer py-1 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
                          onClick={() => {
                            handleProfileData(user.user_id);
                          }}
                        >
                          Update
                        </button>
                        <button
                          className="px-3 cursor-pointer py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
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
