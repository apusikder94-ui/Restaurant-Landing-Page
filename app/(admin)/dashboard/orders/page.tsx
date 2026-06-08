"use client";

import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Eye, Trash2 } from "lucide-react";
import { useDeleteOrderMutation, useGetAllOrdersQuery } from "@/redux/orderApi";

const getStatusColor = (status: string) => {
  switch (status) {
    case "paid":
      return "text-green-600";
    case "pending":
      return "text-yellow-600";
    case "shipped":
      return "text-blue-600";
    case "cancelled":
      return "text-red-600";
    default:
      return "text-gray-600";
  }
};

const Page = () => {
  const { data, isLoading } = useGetAllOrdersQuery();
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [deleteOrder] = useDeleteOrderMutation();
  const orders = data?.orders || [];

  if (isLoading) {
    return <p className="p-6">Loading...</p>;
  }

  const handleDelete = async (id: string) => {
    await deleteOrder({ id });
  };

  return (
    <div className="p-6 flex flex-col gap-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Orders</h1>

        <Button>Total Orders: {orders.length}</Button>
      </div>

      {/* TABLE */}
      <div className="border rounded-xl p-4 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>City</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {orders.map((order: any) => (
              <TableRow key={order._id}>
                <TableCell>{order._id.slice(-6)}</TableCell>

                <TableCell className="font-medium">
                  {order.shipping?.name || order.user?.name}
                </TableCell>

                <TableCell>{order.userEmail || order.user?.email}</TableCell>

                <TableCell>{order.shipping?.address?.city}</TableCell>

                <TableCell>${order.totalAmount}</TableCell>

                <TableCell>
                  <span
                    className={`font-semibold ${getStatusColor(order.paymentStatus)}`}
                  >
                    {order.paymentStatus}
                  </span>
                </TableCell>

                <TableCell>
                  <div className="flex justify-center gap-2">
                    {/* VIEW BUTTON */}
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>

                    {/* DELETE BUTTON (optional) */}
                    <Button 
                    onClick={()=>handleDelete(order._id)}
                    size="icon" variant="destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* ================= MODAL ================= */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white w-[600px] rounded-xl p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Order Details</h2>

            {/* USER INFO */}
            <div className="space-y-1 text-sm">
              <p>
                <b>Name:</b> {selectedOrder.shipping?.name}
              </p>
              <p>
                <b>Email:</b> {selectedOrder.userEmail}
              </p>
              <p>
                <b>Total:</b> ${selectedOrder.totalAmount}
              </p>
              <p>
                <b>Status:</b> {selectedOrder.paymentStatus}
              </p>
            </div>

            {/* SHIPPING ADDRESS */}
            <div className="mt-4">
              <h3 className="font-semibold mb-2">Shipping Address</h3>

              <div className="text-sm space-y-1">
                <p>
                  <b>City:</b> {selectedOrder.shipping?.address?.city}
                </p>
                <p>
                  <b>Country:</b> {selectedOrder.shipping?.address?.country}
                </p>
                <p>
                  <b>Line 1:</b> {selectedOrder.shipping?.address?.line1}
                </p>
                <p>
                  <b>Line 2:</b> {selectedOrder.shipping?.address?.line2}
                </p>
                <p>
                  <b>Postal Code:</b>{" "}
                  {selectedOrder.shipping?.address?.postal_code}
                </p>
                <p>
                  <b>State:</b>{" "}
                  {selectedOrder.shipping?.address?.state || "N/A"}
                </p>
              </div>
            </div>

            {/* PRODUCTS */}
            <div className="mt-4">
              <h3 className="font-semibold mb-2">Products</h3>

              {selectedOrder.products?.map((p: any) => (
                <div key={p._id} className="border rounded-lg p-3 mb-2">
                  <p className="font-medium">{p.name}</p>
                  <p>Price: ${p.price}</p>
                  <p>Qty: {p.quantity}</p>

                  {p.images?.[0] && (
                    <img
                      src={p.images[0]}
                      className="w-20 h-20 object-cover mt-2 rounded"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* CLOSE BUTTON */}
            <Button
              className="mt-4 w-full"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
