"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useGetSearchProductQuery } from "@/redux/productApi";

const SearchPage = () => {
  const searchParams = useSearchParams();

  const q = searchParams.get("q") || "";

  console.log("search query:", q);

  const { data, isLoading, error } = useGetSearchProductQuery(
    { q },
    { skip: !q },
  );

  const products = data?.products || [];
  console.log(products);
  return (
    <div className="px-6 md:px-40 py-10">
      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Search Results for: {q}
        </h1>
        <p className="text-gray-500 mt-2">{products.length} products found</p>
      </div>

      {/* LOADING */}
      {isLoading && <p>Loading...</p>}

      {/* ERROR */}
      {error && <p className="text-red-500">Something went wrong</p>}

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {products.map((product: any) => (
          <Link
            key={product._id}
            href={`/products/${product.slug}`}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden block"
          >
            <div className="relative w-full h-40 bg-gray-100">
              <Image
                src={product.images?.[0] || "/placeholder.png"}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-4">
              <h3 className="text-gray-800 font-semibold truncate">
                {product.name}
              </h3>

              <div className="flex items-center justify-between mt-2">
                <span className="text-blue-600 font-bold">
                  ${product.price}
                </span>
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">
                  View
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* NO PRODUCTS */}
      {!isLoading && products.length === 0 && (
        <p className="text-gray-500 mt-10">No products found</p>
      )}
    </div>
  );
};

export default SearchPage;
