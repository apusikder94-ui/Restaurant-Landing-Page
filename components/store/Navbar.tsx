"use client";

import React, { useState } from "react";
import { Button } from "../ui/button";
import { Search, ShoppingCart, User, LogOut } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import Cart from "./Cart";
import Login from "./Login";

import { useLogoutMutation, useProfileQuery } from "@/redux/authApi";

import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const router = useRouter();

  // Cart
  const cartItems = useSelector((state: any) => state.cart?.cart || []);

  // Auth
  const { data } = useProfileQuery();
  const users = data?.user;

  const [logout] = useLogoutMutation();

  // State
  const [open, setOpen] = useState(false);
  const [loginDialog, setDialog] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (!query.trim()) return;
    router.push(`/search?q=${query}`);
  };

  const handleLogout = async () => {
    try {
      await logout().unwrap();

      router.push("/");
      router.refresh();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-blue-600 text-white">
      <div className="px-6 md:px-40 py-3">
        {/* =======================
            DESKTOP NAVBAR
        ======================= */}
        <div className="hidden sm:flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => router.push("/")}
            className="text-xl font-bold italic cursor-pointer"
          >
            E-<span className="text-orange-200">commerch</span>
          </div>

          {/* Search */}
          <div className="relative w-[400px]">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white px-4 py-2 rounded-full text-black text-sm outline-none"
              placeholder="Search product..."
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />

            <Button
              onClick={handleSearch}
              className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full"
            >
              <Search size={18} />
            </Button>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            <div
              className="relative cursor-pointer"
              onClick={() => setOpen(true)}
            >
              <ShoppingCart />

              <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
                {cartItems.length}
              </span>
            </div>

            {/* User */}
            {users ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="cursor-pointer">
                    <AvatarImage src={users.profilePic} />
                    <AvatarFallback>{users?.name?.slice(0, 1)}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>{users.name}</DropdownMenuLabel>

                  <DropdownMenuSeparator />

                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      onClick={() => router.push("/profile")}
                      className="cursor-pointer"
                    >
                      <User className="mr-2 h-4 w-4" />
                      My Profile
                    </DropdownMenuItem>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer text-red-500"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                className="px-6 bg-white text-black hover:bg-violet-500 hover:text-white"
                onClick={() => setDialog(true)}
              >
                Login
              </Button>
            )}
          </div>
        </div>

        {/* =======================
            MOBILE NAVBAR
        ======================= */}
        <div className="sm:hidden flex flex-col gap-3">
          {/* Top Row */}
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              onClick={() => router.push("/")}
              className="text-lg font-bold italic cursor-pointer"
            >
              E-<span className="text-orange-200">commerch</span>
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              {/* Cart */}
              <div
                className="relative cursor-pointer"
                onClick={() => setOpen(true)}
              >
                <ShoppingCart size={20} />

                <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
                  {cartItems.length}
                </span>
              </div>

              {/* User */}
              {users ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Avatar className="cursor-pointer">
                      <AvatarImage src={users.profilePic} />
                      <AvatarFallback>
                        {users?.name?.slice(0, 1)}
                      </AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>{users.name}</DropdownMenuLabel>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                      onClick={() => router.push("/profile")}
                      className="cursor-pointer"
                    >
                      <User className="mr-2 h-4 w-4" />
                      My Profile
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer text-red-500"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button size="sm" onClick={() => setDialog(true)}>
                  Login
                </Button>
              )}
            </div>
          </div>

          {/* Search */}
          <div className="relative w-full">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white px-4 py-2 rounded-full text-black text-sm outline-none"
              placeholder="Search product..."
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />

            <Button
              onClick={handleSearch}
              className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full"
            >
              <Search size={18} />
            </Button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <Cart open={open} setOpen={setOpen} />
      <Login open={loginDialog} setOpen={setDialog} />
    </div>
  );
};

export default Navbar;
