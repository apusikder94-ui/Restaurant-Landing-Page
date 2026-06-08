"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/admin/Navbar";
import Sidebar from "@/components/admin/Sidebar";
import { Menu } from "lucide-react";
import { useRouter } from "next/navigation";
import { useProfileQuery } from "@/redux/authApi";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  // 🔥 AUTH
  const { data, isLoading } = useProfileQuery();

  const user = data?.user;

  // 🔐 PROTECT ADMIN ROUTE
  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace("/");
      return;
    }

    if (user.role !== "admin") {
      router.replace("/");
    }
  }, [user, isLoading, router]);

  // ⛔ prevent flicker (important)
  if (isLoading || !user || user.role !== "admin") {
    return null;
  }

  return (
    <div className="flex min-h-screen">

      {/* ================= DESKTOP SIDEBAR ================= */}
      <div className="hidden md:block md:w-[15%]">
        <Sidebar />
      </div>

      {/* ================= MOBILE SIDEBAR ================= */}
      {open && (
        <div className="fixed inset-0 z-50 flex md:hidden">

          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />

          <div className="relative w-[70%] bg-white h-full shadow-lg z-50">
            <Sidebar />
          </div>
        </div>
      )}

      {/* ================= MAIN CONTENT ================= */}
      <div className="w-full md:w-[85%]">

        {/* TOP NAVBAR */}
        <div className="flex items-center justify-between px-4 py-3 border-b">

          <button
            className="md:hidden"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>

          <div className="flex-1">
            <Navbar />
          </div>

        </div>

        {/* PAGE CONTENT */}
        <div className="p-4 md:p-6">
          {children}
        </div>

      </div>
    </div>
  );
};

export default Layout;