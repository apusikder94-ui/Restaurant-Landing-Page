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
import { Trash2, ShieldCheck, Edit } from "lucide-react";

import {
  useDeleteUserMutation,
  useGetAllUserQuery,
} from "@/redux/authApi";

import UserEdit from "@/components/admin/UserEdit";

const Page = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const { data } = useGetAllUserQuery();
  const [deleteUser] = useDeleteUserMutation();

  const users = data?.user || [];

  // ✅ DELETE
  const handleDelete = async (id: string) => {
    await deleteUser({ id });
  };

  // ✅ EDIT OPEN
  const handleEdit = (user: any) => {
    setSelected(user);
    setOpen(true);
  };

  return (
    <div className="p-6 flex flex-col gap-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">All Users</h1>

        <Button>
          Total Users: {users.length}
        </Button>
      </div>

      {/* Table */}
      <div className="border rounded-xl p-4 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className="text-center">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {users.map((user: any) => (
              <TableRow key={user._id}>

                <TableCell>{user._id}</TableCell>

                <TableCell className="font-medium">
                  {user.name}
                </TableCell>

                <TableCell>{user.email}</TableCell>

                <TableCell>
                  {user.role === "admin" ? (
                    <span className="text-blue-600 font-medium flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4" />
                      Admin
                    </span>
                  ) : (
                    <span className="text-gray-600">
                      User
                    </span>
                  )}
                </TableCell>

                <TableCell>
                  <div className="flex justify-center gap-2">

                    {/* EDIT */}
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => handleEdit(user)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>

                    {/* DELETE */}
                    <Button
                      size="icon"
                      variant="destructive"
                      onClick={() => handleDelete(user._id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>

                  </div>
                </TableCell>

              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* EDIT MODAL */}
      <UserEdit
        open={open}
        setOpen={setOpen}
        select={selected}
      />

    </div>
  );
};

export default Page;