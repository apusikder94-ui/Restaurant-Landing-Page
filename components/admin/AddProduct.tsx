"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Upload, X } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { IDialog } from "@/type/type";
import { useForm } from "react-hook-form";
import { useCreateProductMutation, useUpdatedProductMutation } from "@/redux/productApi";
import { useGetAllCategoryQuery } from "@/redux/categoryApi";

type ProductFormData = {
  name: string;
  price: number;
  discountPrice: number;
  stock: number;
  description: string;
};

const AddProduct = ({ open, setOpen, select }: IDialog) => {
  const [category, setCategory] = useState<string>("");
  const [images, setImages] = useState<File[]>([]);
  const [preImg, setPreImg] = useState<string[]>([]);
  const [createProduct] = useCreateProductMutation();
  const [updatedProduct] = useUpdatedProductMutation();
  const { register, handleSubmit, reset, setValue } = useForm<ProductFormData>();
  const { data } = useGetAllCategoryQuery();
  const categorys = data?.category || []

  useEffect(() => {
    if (select) {
      console.log(select.category?._id)
      setValue("name", select?.name || "")
      setValue("description", select?.description || "")
      setValue("price", select?.price || "")
      setValue("stock", select?.stock || "")
      setValue("discountPrice", select?.discountPrice || "")
      setCategory(select.category?._id || "");
      setPreImg(select.images || []);
    }
  }, [select, setValue])


  // IMAGE HANDLER
  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const fileArray = Array.from(files);

    setImages(fileArray);

    const previewUrls = fileArray.map((file) =>
      URL.createObjectURL(file)
    );

    setPreImg(previewUrls);
  };

  // REMOVE IMAGE
  const removeImage = (index: number) => {
    setPreImg((prev) => {
      const copy = [...prev];
      URL.revokeObjectURL(copy[index]);
      copy.splice(index, 1);
      return copy;
    });

    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // CLEAN MEMORY
  useEffect(() => {
    return () => {
      preImg.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [preImg]);

  // SUBMIT
  const onSubmit = async (data: ProductFormData) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("price", String(data.price));
    formData.append("discountPrice", String(data.discountPrice));
    formData.append("stock", String(data.stock));
    formData.append("description", data.description);
    formData.append("category", category);

    images.forEach((img) => {
      formData.append("images", img);
    });

    try {
      if (select) {
        const res = await updatedProduct({ id: select._id, formData }).unwrap();
        console.log(res)
      } else {
        const res = await createProduct(formData).unwrap();
      }
      reset();
      setCategory("");
      setImages([]);
      setPreImg([]);
      setOpen(false);
    } catch (error) {
      console.error("Product create failed:", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-full p-6 sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Create Product</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">

            {/* LEFT SIDE */}
            <div className="space-y-5">

              {/* IMAGE */}
              <div>
                <Label className="mb-2 block">Product Image</Label>

                <label className="cursor-pointer">
                  <div className="h-32 w-full border-2 border-dashed border-blue-400 rounded-lg flex flex-col items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 transition">
                    <Upload className="text-blue-500" />
                    <p className="text-sm text-gray-500">
                      Upload product image
                    </p>
                  </div>

                  <Input
                    type="file"
                    multiple
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>

                {/* PREVIEW */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {preImg.map((img, index) => (
                    <div key={index} className="relative">
                      <img
                        src={img}
                        alt="preview"
                        className="h-20 w-20 object-cover rounded-md border"
                      />

                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* CATEGORY */}
              <div>
                <Label className="mb-2 block">Category</Label>

                <Select
                  value={category}
                  onValueChange={(value) => setCategory(value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      {categorys?.map((c: any) => (
                        <SelectItem key={c._id} value={c._id}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* STOCK */}
              <div>
                <Label className="mb-2 block">Stock</Label>
                <Input
                  type="number"
                  {...register("stock")}
                  placeholder="Enter stock quantity"
                />
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-5">

              <div>
                <Label>Product Name</Label>
                <Input {...register("name")} />
              </div>

              <div>
                <Label>Price</Label>
                <Input type="number" {...register("price")} />
              </div>

              <div>
                <Label>Discount Price</Label>
                <Input type="number" {...register("discountPrice")} />
              </div>

              <div>
                <Label>Description</Label>
                <Textarea {...register("description")} />
              </div>

            </div>
          </div>

          {/* BUTTON */}
          <div className="mt-6">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
            >
       {select ? "Update Product":"Create Product"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddProduct;