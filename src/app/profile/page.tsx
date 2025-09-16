"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "../utils/supabase/client";
import { toast } from "react-toastify";

interface AdminProfileType {
  id: string;
  name: string;
  email: string;
  role: string;
  address: string;
  phone?: string; // optional
}
const AdminProfile = () => {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [profileId, setProfileId] = useState<string>("");
  const [admin, setAdmin] = useState<AdminProfileType>({
    id: "",
    name: "",
    email: "",
    role: "",
    address: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (admin) setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const id = localStorage.getItem("profileUseId");
    console.log("id s", id);
    if (id) setProfileId(id);
  }, []);
  const fetchProfileData = async () => {
    if (!profileId) return;
    const { data, error } = await supabase
      .from("profile")
      .select()
      .eq("user_id", profileId);

    const profilData = data?.find((profile) => profile);
    console.log(profilData);
    setAdmin(profilData);
    console.log(error);
  };
  useEffect(() => {
    fetchProfileData();
  }, [profileId]);
  const handleUpdate = async () => {
    setIsEdit((prev) => !prev);
    if (isEdit) {
      if (
        !admin?.name.trim() ||
        !admin?.address.trim() ||
        !admin?.phone?.trim()
      ) {
        alert("all filed should be filled");
        return;
      }
      const { data, error } = await supabase
        .from("profile")
        .update({
          name: admin.name,
          address: admin.address,
          phone: admin.phone,
        })
        .eq("user_id", profileId);
      //   console.log(data);

      if (error) {
        console.error("Update error:", error.message);
        toast.error("Failed to update profile");
      } else {
        toast.success(`${admin.name} Profile updated successfully`);
        setIsEdit(false);
        if (data) setAdmin(data[0]);
      }
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-profile bg-center bg-cover py-10">
      <div className="bg-gray-100 shadow-lg rounded-2xl p-6 px-10">
        <h2 className="text-xl font-bold text-center mb-4 text-[#154D71]">
          {admin.role == "admin" ? "Admin Profile" : "User Profile"}
        </h2>

        <div className="space-y-4">
          {/* Name */}
          <div>
            <p className="text-sm text-gray-500">Name</p>
            {isEdit ? (
              <input
                type="text"
                name="name"
                required
                value={admin?.name}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded mt-1 outline-none border-gray-400 text-gray-800"
              />
            ) : (
              <p className="font-medium">{admin?.name}</p>
            )}
          </div>

          <div>
            <p className="text-sm text-gray-500">Address</p>
            {isEdit ? (
              <input
                type="text"
                name="address"
                required
                value={admin?.address}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded mt-1 outline-none border-gray-400 text-gray-800"
              />
            ) : (
              <p className="font-medium">{admin?.address}</p>
            )}
          </div>

          <div>
            <p className="text-sm text-gray-500">Phone</p>
            {isEdit ? (
              <input
                type="text"
                name="phone"
                required
                value={admin?.phone}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded mt-1 outline-none border-gray-400 text-gray-800"
              />
            ) : (
              <p className="font-medium">{admin?.phone}</p>
            )}
          </div>

          {!isEdit && (
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium">{admin?.email}</p>
            </div>
          )}

          {!isEdit && (
            <div>
              <p className="text-sm text-gray-500">Role</p>
              <span className="inline-block px-3 py-1 text-sm font-semibold text-white bg-blue-600 rounded-full">
                {admin?.role}
              </span>
            </div>
          )}
        </div>
        <div className="w-full flex items-center justify-center">
          <button
            type="submit"
            className="px-10 py-2 bg-[#154D71]/95 text-white rounded-md cursor-pointer hover:bg-[#154D71] transition"
            onClick={() => handleUpdate()}
          >
            {isEdit ? "Save Changes" : "Edit"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
