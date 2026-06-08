"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

import { useGetAllProductQuery } from "@/redux/productApi";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/cartSlice";
import { ICartInterface } from "@/type/type";

const Product = () => {
  const { data, isLoading, error } = useGetAllProductQuery();
  const dispatch = useDispatch();

  const products = data?.products || [];

  if (isLoading) {
    return (
      <div className="px-4 md:px-40 py-10">
        <p className="text-gray-500">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 md:px-40 py-10">
        <p className="text-red-500">Failed to load products</p>
      </div>
    );
  }

  const handleAddToCart = (product: ICartInterface) => {
    dispatch(
      addToCart({
        _id: product._id,
        name: product.name,
        price: product.price,
        images: product.images[0],
        quantity: 1,
      })
    );
  };

  return (
    <div className="px-3 sm:px-6 md:px-40 py-10 md:py-16">

      {/* HEADER */}
      <div className="flex items-end justify-between mb-6 md:mb-8">
        <h3 className="text-xl md:text-3xl font-bold text-gray-800">
          Popular Products
        </h3>

        <span className="text-xs md:text-sm text-gray-500">
          {products.length} items
        </span>
      </div>

      {/* GRID (MOBILE FIX ONLY) */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6">

        {products.map((item: any) => (
          <div
            key={item._id}
            className="group bg-white rounded-xl md:rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition overflow-hidden"
          >

            {/* IMAGE */}
            <div className="relative w-full h-32 sm:h-40 md:h-44 bg-gray-50 overflow-hidden">

              {item.discountPrice && (
                <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] md:text-xs px-2 py-1 rounded">
                  SALE
                </span>
              )}

              <Link href={`/products/${item.slug}`}>
                <Image
                  src={item.images?.[0] || "/placeholder.jpg"}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition"
                />
              </Link>
            </div>

            {/* CONTENT */}
            <div className="p-3 md:p-4 flex flex-col gap-2 md:gap-3">

              {/* CATEGORY */}
              <div className="flex items-center gap-2">
                <Image
                  src={item.category?.image || "/placeholder.jpg"}
                  alt={item.category?.name}
                  width={18}
                  height={30}
                  className="rounded-full object-cover"
                />

                <span className="text-[10px] md:text-xs text-gray-500">
                  {item.category?.name}
                </span>
              </div>

              {/* NAME */}
              <h4 className="text-xs md:text-sm font-semibold text-gray-800 line-clamp-1">
                {item.name}
              </h4>

              {/* PRICE + BUTTON */}
              <div className="flex items-center justify-between">

                <div className="flex flex-col">
                  <span className="text-blue-600 font-bold text-sm md:text-base">
                    ${item.price}
                  </span>

                  {item.discountPrice && (
                    <span className="text-[10px] md:text-xs text-gray-400 line-through">
                      ${item.discountPrice}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => handleAddToCart(item)}
                  className="bg-gray-900 text-white text-[10px] md:text-xs px-2 md:px-3 py-1 md:py-1.5 rounded hover:bg-blue-600 transition"
                >
                  Add
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Product;