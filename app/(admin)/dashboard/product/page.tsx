'use client'
import React, { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from '@/components/ui/button'
import { Edit, Plus, Trash2 } from 'lucide-react'
import AddProduct from '@/components/admin/AddProduct'
import { useDeleteProductMutation, useGetAllProductQuery } from '@/redux/productApi'
import Image from 'next/image'
import { toast } from 'sonner'

const Page = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [deleteProduct] = useDeleteProductMutation();
  const [selected, setSeleted] = useState()
  const { data, isLoading } = useGetAllProductQuery();
  const products = data?.products || [];

  const handleDelete = async (id: string) => {

    await deleteProduct({ id }).unwrap();
    toast.success("Product delete successFully")
  }
  const handleUpdate = (product: any) => {
    setSeleted(product);
    setOpen(true)
  }

  return (
    <div className="p-6 flex flex-col gap-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">Product List</h3>

        <Button onClick={() => setOpen(true)} className="bg-blue-700 hover:bg-blue-800">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* TABLE CONTAINER */}
      <div className="border rounded-xl shadow-sm overflow-hidden">

        <Table>
          <TableHeader className="bg-gray-100">
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="text-center">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>

            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-6">
                  Loading products...
                </TableCell>
              </TableRow>
            ) : (
              products.map((product: any, index: number) => (
                <TableRow key={product._id} className="hover:bg-gray-50">

                  {/* INDEX */}
                  <TableCell className="font-medium">
                    {index + 1}
                  </TableCell>

                  {/* PRODUCT INFO */}
                  <TableCell>
                    <div className="flex items-center gap-3">

                      {product.images?.[0] && (
                        <Image
                          src={product.images[0]}
                          alt="product"
                          width={45}
                          height={45}
                          className="rounded-md object-cover border"
                        />
                      )}

                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-xs text-gray-500">
                          {product.slug}
                        </p>
                      </div>

                    </div>
                  </TableCell>

                  {/* CATEGORY */}
                  <TableCell>
                    <span className="px-2 py-1 text-xs bg-gray-100 rounded-md">
                      {product.category?.name}
                    </span>
                  </TableCell>

                  {/* STOCK */}
                  <TableCell>
                    <span className="font-medium">
                      {product.stock}
                    </span>
                  </TableCell>

                  {/* PRICE */}
                  <TableCell>
                    <span className="font-semibold text-green-600">
                      ${product.price}
                    </span>
                  </TableCell>

                  {/* ACTION */}
                  <TableCell>
                    <div className="flex items-center justify-center gap-2">

                      <Button
                        onClick={() => handleUpdate(product)}
                        size="sm" variant="outline">
                        <Edit className="w-4 h-4" />
                      </Button>

                      <Button
                        onClick={() => handleDelete(product._id)}
                        size="sm" variant="destructive">
                        <Trash2
                          className="w-4 h-4" />
                      </Button>

                    </div>
                  </TableCell>

                </TableRow>
              ))
            )}

          </TableBody>

        </Table>
      </div>

      <AddProduct open={open} setOpen={setOpen} select={selected} />
    </div>
  )
}

export default Page