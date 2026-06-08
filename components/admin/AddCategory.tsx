import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { IDialog } from "@/type/type";
import { Upload, X } from "lucide-react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { useCreateCategoryMutation, useUpdateCategoryMutation } from "@/redux/categoryApi";

const AddCategory = ({ open, setOpen, select }: IDialog) => {
  const [name, setName] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();

  useEffect(() => {
    if (select) {
      setName(select.name || "");
      setPreview(select.image || "");
    }
  }, [select]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setImage(null);
    setPreview("");
  };

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);

    if (image) {
      formData.append("image", image);
    }
    if (select) {
      await updateCategory({
        id: select._id,
        formData,
      }).unwrap();
    } else {
      await createCategory(formData)
    }
    setOpen(false);
    setName("");
    setImage(null)
  };

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Category</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex justify-center">
            <Label
              htmlFor="image"
              className="flex h-36 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-blue-400 bg-blue-50 hover:bg-blue-100 transition"
            >
              <Upload size={30} />
              <span className="mt-2 text-sm text-gray-600">
                Upload Category Image
              </span>
            </Label>

            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleChange}
              className="hidden"
            />
          </div>

          {preview && (
            <div className="relative w-20 h-20">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full rounded-lg object-cover border"
              />

              <button
                type="button"
                onClick={removeImage}
                className="absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white"
              >
                <X size={14} />
              </button>
            </div>
          )}

          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Category Name"
            required
          />

          <Button
            type="submit"
            className="w-full"
          >
            {select ? " Update Category" : " Create Category"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddCategory;