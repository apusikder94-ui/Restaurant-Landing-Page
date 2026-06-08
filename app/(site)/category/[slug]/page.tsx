"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useGetAllProductByCategoryQuery } from "@/redux/productApi";
import { useParams } from "next/navigation";

const Page = () => {
  const params = useParams();
  const slug = params.slug as string;

  const { data, isLoading, error } = useGetAllProductByCategoryQuery(
    { slug },
    { skip: !slug }
  );

  const products = data?.product || [];
  console.log(products)
  if (isLoading) {
    return (
      <div className="px-6 md:px-40 py-10">
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-6 md:px-40 py-10">
        <p>Failed to load products</p>
      </div>
    );
  }

  return (
    <div className="px-6 md:px-40 py-10">
      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Category Products
        </h1>
        <p className="text-gray-500 mt-2">
          All products in this category
        </p>
      </div>

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {products.map((item: any) => (
          
          <Link
            key={item._id}
            href={`/products/${item.slug}`}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden block"
          >
            {/* IMAGE */}
            <div className="relative w-full h-40 bg-gray-100">
              <Image
                src={item.images?.[0] || "/placeholder.png"}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>

            {/* DETAILS */}
            <div className="p-4 flex flex-col gap-2">
              <h3 className="text-gray-800 font-semibold truncate">
                {item.name}
              </h3>

              <p className="text-sm text-gray-500">
                ⭐ {item.rating || "4.5"}
              </p>

              <div className="flex items-center justify-between mt-2">
                <span className="text-blue-600 font-bold">
                  ${item.price}
                </span>

                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700">
                  View
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Page;