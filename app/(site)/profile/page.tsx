"use client";

import React, { useState } from "react";
import { useProfileQuery, useUpdateUserMutation } from "@/redux/authApi";
import { useGetUserOrdersQuery } from "@/redux/orderApi";

const Page = () => {
  const { data, isLoading } = useProfileQuery();
  const { data: orderData, isLoading: orderLoading } =
    useGetUserOrdersQuery();

  const [updateUser, { isLoading: updating }] = useUpdateUserMutation();

  const user = data?.user;
  const orders = orderData?.orders || [];

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleOpen = () => {
    setName(user?.name || "");
    setOpen(true);
  };

  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append("name", name);

    if (file) {
      formData.append("profilePic", file);
    }

    try {
      await updateUser({ formData }).unwrap();
      setOpen(false);
    } catch (error) {
      console.log("Update error:", error);
    }
  };

  if (isLoading || orderLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 pt-10 flex flex-col lg:flex-row gap-6 w-full">

      {/* ================= PROFILE ================= */}
      <div className="w-full lg:w-1/3 bg-white shadow-md rounded-xl p-6">

        <h2 className="text-xl font-bold mb-6">My Profile</h2>

        <div className="flex flex-col items-center text-center">

          <img
            src={user?.profilePic}
            className="w-24 h-24 rounded-full object-cover mb-3"
          />

          <h3 className="font-semibold text-lg">{user?.name}</h3>
          <p className="text-gray-500 text-sm">{user?.email}</p>

          {/* EDIT BUTTON */}
          <button
            onClick={handleOpen}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Edit Profile
          </button>
        </div>

        <div className="mt-6 text-sm text-gray-600 space-y-2">
          <p><b>Role:</b> {user?.role}</p>
          <p><b>Orders:</b> {orders.length}</p>
        </div>
      </div>

      {/* ================= ORDERS ================= */}
      <div className="w-full lg:w-2/3 bg-white shadow-md rounded-xl p-6">

        <h2 className="text-xl font-bold mb-6">My Orders</h2>

        {orders.length === 0 ? (
          <p className="text-gray-500">No orders found</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order: any) => (
              <div key={order._id} className="border rounded-lg p-4">

                <div className="flex justify-between">
                  <div className="flex gap-3 items-center">
                    <img
                      src={order.products[0]?.images?.[0]}
                      className="w-14 h-14 object-cover rounded"
                    />

                    <div>
                      <h3 className="font-semibold">
                        {order.products[0]?.name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        #{order._id.slice(-6)}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold">${order.totalAmount}</p>
                    <p className="text-xs text-green-600">
                      {order.paymentStatus}
                    </p>
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="mt-3 text-sm text-gray-600">
                  {order.shipping?.name},{" "}
                  {order.shipping?.address?.city},{" "}
                  {order.shipping?.address?.country}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= DIALOG ================= */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white w-[400px] p-6 rounded-xl">

            <h2 className="text-xl font-bold mb-4">
              Edit Profile
            </h2>

            {/* NAME */}
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full border p-2 rounded mb-3"
            />

            {/* IMAGE */}
            <input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full mb-4"
            />

            {/* BUTTONS */}
            <div className="flex gap-2">

              <button
                onClick={() => setOpen(false)}
                className="w-1/2 bg-gray-300 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                disabled={updating}
                className="w-1/2 bg-blue-600 text-white py-2 rounded"
              >
                {updating ? "Updating..." : "Save"}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Page;