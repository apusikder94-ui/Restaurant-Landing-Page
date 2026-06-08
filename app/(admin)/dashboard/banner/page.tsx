"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"

const Page = () => {
  const [image, setImage] = useState<string | null>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    alert("Banner updated successfully!")
    // এখানে API call করবে (backend save)
  }

  return (
    <div className="p-6 flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Banner Settings</h1>
        <Button onClick={handleSave}>
          Save Banner
        </Button>
      </div>

      {/* Upload Box */}
      <div className="border rounded-xl p-6 flex flex-col gap-4 bg-white">
        
        <Input type="file" accept="image/*" onChange={handleImageChange} />

        {/* Preview */}
        {image && (
          <div className="relative w-full h-[300px] border rounded-lg overflow-hidden">
            <Image
              src={image}
              alt="Banner Preview"
              fill
              className="object-cover"
            />
          </div>
        )}
      </div>

      {/* Current Banner Example */}
      <div className="border rounded-xl p-4">
        <h2 className="font-semibold mb-2">Current Banner</h2>

        <div className="relative w-full h-[250px]">
          <Image
            src={
              image ||
              "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9f5"
            }
            alt="Current Banner"
            fill
            className="object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  )
}

export default Page