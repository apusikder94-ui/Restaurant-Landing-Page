"use client";

import React from "react";
import { Input } from "../ui/input";
import { Bell, Search, User, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "../ui/button";
import { useLogoutMutation, useProfileQuery } from "@/redux/authApi";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();

  // 🔥 REAL AUTH
  const { data } = useProfileQuery();
  const user = data?.user;

  const [logout] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logout().unwrap();

      router.push("/");
      router.refresh(); // 🔥 important to reset auth state
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full border-b px-6 py-4">
      <div className="flex items-center justify-between">

        {/* SEARCH */}
        <div className="flex items-center relative">
          <Input
            placeholder="Search any product"
            className="px-7 w-60"
          />
          <Search
            size={16}
            className="absolute left-2 text-gray-500"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="flex gap-4 items-center">
          <Bell />

          {/* USER SECTION */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage src={user.profilePic} />
                  <AvatarFallback>
                    {user.name?.slice(0, 1)}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuLabel>
                  My Account
                </DropdownMenuLabel>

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
              className="bg-black text-white"
              onClick={() => router.push("/login")}
            >
              Login
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;