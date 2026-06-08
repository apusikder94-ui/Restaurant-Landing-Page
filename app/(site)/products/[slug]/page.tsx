"use client";

import { Button } from "@/components/ui/button";
import { addToCart, productBuyNow } from "@/redux/cartSlice";
import { useGetSingleProductQuery } from "@/redux/productApi";
import { ICartInterface } from "@/type/type";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import { useDispatch } from "react-redux";

const Page = () => {
  const [count, setCount] = useState(1)
  const params = useParams();
  const slug = params.slug as string;
  const dispatch = useDispatch()

  const { data, isLoading, error } = useGetSingleProductQuery(
    { slug },
    { skip: !slug }
  );

  const product = data?.product;

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-lg">Loading product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-red-500">Something went wrong!</p>
      </div>
    );
  }

  if (!product) return null;

  // QUANTITY
  const increment = () => setCount((prev) => prev + 1);

  const decrement = () =>
    setCount((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        _id: product._id,
        name: product.name,
        price: product.price,
        images: product.images[0],
        quantity: count
      })
    );
  };
  const handleBuy = () => {
    dispatch(
      productBuyNow({
        _id: product._id,
        name: product.name,
        price: product.price,
        images: product.images[0],
        quantity: count
      })
    );
  };
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* IMAGE SECTION */}
        <div className="relative h-120 rounded-2xl overflow-hidden  bg-gray-100 w-full">
          <Image
            src={product?.images?.[0] || "/placeholder.png"}
            alt={product.name}
            fill
            className="object-cover hover:scale-105 transition duration-300"
          />
        </div>

        {/* PRODUCT INFO */}
        <div className="flex flex-col gap-5">

          <h1 className="text-3xl font-bold text-gray-900">
            {product.name}
          </h1>

          <p className="text-2xl font-semibold text-green-600">
            ${product.price}
          </p>

          <p className="text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* STOCK STATUS */}
          <p className="text-sm">
            {product.stock > 0 ? (
              <span className="text-green-600 font-medium">In Stock</span>
            ) : (
              <span className="text-red-500 font-medium">Out of Stock</span>
            )}
          </p>

          {/* QUANTITY */}
          <div className="flex items-center gap-4 border rounded-lg w-fit px-4 py-2">
            <button
              onClick={decrement}
              className="text-sm px-2">-</button>
            <span className="text-sm">{count}</span>
            <button
              onClick={increment}
              className="text-sm px-2">+</button>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-3">
            <Button
              onClick={() => handleAddToCart(product)}
              className="px-6 py-5 bg-black text-white rounded-xl hover:bg-gray-800">
              Add to Cart
            </Button>

            <Button
              onClick={() => handleBuy(product)}
              className="px-6 py-5 bg-green-600 text-white rounded-xl hover:bg-green-700">
              Buy Now
            </Button>
          </div>

          {/* META INFO */}
          <div className="mt-6 border-t pt-4 text-sm text-gray-500 space-y-1">
            <p><b>Slug:</b> {product.slug}</p>
            <p><b>Stock:</b> {product.stock}</p>
            <p><b>Status:</b> {product.status}</p>
          </div>
        </div>
      </div>

      {/* DETAILS SECTION */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">Product Details</h2>

        <div className="bg-gray-50 p-6 rounded-xl space-y-2 text-gray-700">
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
};

export default Page;