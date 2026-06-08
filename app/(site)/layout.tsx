"use client";

import Navbar from "@/components/store/Navbar";

import React, { useEffect } from "react";


const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col">
      <Navbar />
      {children}
    </div>
  );
};

export default Layout;