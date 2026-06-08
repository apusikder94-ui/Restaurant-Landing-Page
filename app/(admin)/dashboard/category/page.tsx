"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit, Plus, Trash2 } from "lucide-react";
import AddCategory from "@/components/admin/AddCategory";
import {
  useDeleteCategoryMutation,
  useGetAllCategoryQuery,
} from "@/redux/categoryApi";
import Image from "next/image";
import { toast } from "sonner";

const Page = () => {
  const [open, setOpen] = useState(false);
  const [select, setSelect] = useState<any>(null);

  const { data, isLoading, isError } = useGetAllCategoryQuery();
  const [deleteCategory] = useDeleteCategoryMutation();

  const categories = data?.category ?? [];

  const handleDelete = async (id: string) => {
    try {
      await deleteCategory(id).unwrap();
      toast.success("Category deleted");
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Delete failed");
    }
  };

  const handleUpdate = (category: any) => {
    setSelect(category);
    setOpen(true);
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <p className="text-gray-500">Loading categories...</p>
      </div>
    );
  }


  return (
    <div className="p-6 flex flex-col gap-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Category List</h1>

        <Button
          onClick={() => {
            setSelect(null);
            setOpen(true);
          }}
          className="bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </div>

      {/* TABLE */}
      <div className="border rounded-xl p-4 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Total Products</TableHead>
              <TableHead className="text-center">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {categories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-gray-500">
                  No categories found
                </TableCell>
              </TableRow>
            ) : (
              categories.map((category: any, index: number) => (
                <TableRow key={category._id}>
                  {/* INDEX */}
                  <TableCell>{index + 1}</TableCell>

                  {/* CATEGORY */}
                  <TableCell className="flex items-center gap-3">
                    {category.image && (
                      <div className="relative w-12 h-12 rounded overflow-hidden">
                        <Image
                          src={category.image}
                          alt={category.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    )}

                    <span className="font-medium">{category.name}</span>
                  </TableCell>

                  {/* PRODUCTS */}
                  <TableCell>{category.products?.length ?? 0}</TableCell>

                  {/* ACTION */}
                  <TableCell>
                    <div className="flex justify-center gap-2">
                      {/* EDIT */}
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => handleUpdate(category)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>

                      {/* DELETE */}
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={() => handleDelete(category._id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* MODAL */}
      <AddCategory
        open={open}
        setOpen={setOpen}
        select={select}
      />
    </div>
  );
};

export default Page;