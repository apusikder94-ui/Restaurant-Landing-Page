"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { useGetAllCategoryQuery } from "@/redux/categoryApi";

const Category = () => {
  const { data, isLoading, error } = useGetAllCategoryQuery();

  const categories = data?.category || [];

  if (isLoading) {
    return (
      <div className="px-6 md:px-40 py-10">
        <p>Loading categories...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-6 md:px-40 py-10">
        <p>Failed to load categories</p>
      </div>
    );
  }

  return (
    <div className="px-3 sm:px-6 md:px-40 flex flex-col py-10">

      {/* TITLE */}
      <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-5">
        Explore Popular Categories
      </h3>

      <Carousel>

        <CarouselContent>

          {categories.map((cat: any) => (
            <CarouselItem
              key={cat._id}

              // ✅ MOBILE FIX ONLY (desktop unchanged)
              className="basis-1/4 lg:basis-1/7"
            >

              <Link
                href={`/category/${cat.slug}`}
                className="flex flex-col items-center gap-2 sm:gap-3 cursor-pointer active:scale-95 transition"
              >

                {/* IMAGE MOBILE FIX */}
                <Image
                  className="
                    h-20 w-20 sm:h-32 sm:w-32 md:h-40 md:w-40
                    bg-orange-200 p-1 rounded-full object-cover
                  "
                  src={cat.image}
                  alt={cat.name}
                  width={160}
                  height={160}
                />

                {/* TEXT */}
                <h4 className="text-sm sm:text-base md:text-lg font-medium text-gray-700 text-center">
                  {cat.name}
                </h4>

              </Link>

            </CarouselItem>
          ))}

        </CarouselContent>

        {/* NAV BUTTONS (HIDE ON MOBILE) */}
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />

      </Carousel>
    </div>
  );
};

export default Category;