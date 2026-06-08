"use client";

import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { ICartInterface, IDialog } from "@/type/type";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash } from "lucide-react";

import {
  deleteProduct,
  ProductDecrement,
  ProductIncrement,
} from "@/redux/cartSlice";

import axios from "axios";
import { useProfileQuery } from "@/redux/authApi";
import { useRouter } from "next/navigation";
import Login from "./Login";

const Cart = ({ open, setOpen }: IDialog) => {
  const router = useRouter();
  const [loginOpen, setLoginOpen] = useState(false);
  const { data: user } = useProfileQuery();
  const dispatch = useDispatch();
  const cart = useSelector((state: any) => state.cart.cart);

  // TOTAL PRICE
  const total = cart?.reduce(
    (acc: number, item: ICartInterface) => acc + item.price * item.quantity,
    0,
  );

  // DELETE ITEM
  const handleDelete = (item: ICartInterface) => {
    dispatch(deleteProduct(item));
  };

  // INCREMENT
  const handleIncrement = (item: ICartInterface) => {
    dispatch(ProductIncrement(item));
  };

  // DECREMENT
  const handleDecrement = (item: ICartInterface) => {
    dispatch(ProductDecrement(item));
  };

  // CHECKOUT
  const handleCheckout = async () => {
    try {
      if (!user) {
        setOpen(false); // cart close
        setLoginOpen(true); // login modal open
        return;
      }

      const { data } = await axios.post(
        "http://localhost:8080/api/v1/stripe/create-checkout-session",
        { cart },
        {
          withCredentials: true,
        },
      );

      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (error: any) {
      console.log(error.message);
    }
  };
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-6">
        {/* HEADER */}
        <SheetHeader className="mb-4">
          <SheetTitle className="flex items-center gap-2 text-xl font-bold">
            <ShoppingCart size={20} />
            Your Cart
          </SheetTitle>
        </SheetHeader>

        {/* CART ITEMS */}
        <div className="flex-1 overflow-y-auto space-y-4">
          {cart?.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <ShoppingCart size={40} className="mb-2" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map((item: ICartInterface) => (
              <div
                key={item._id}
                className="flex items-center gap-3 border rounded-xl p-3"
              >
                {/* IMAGE */}
                <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={item.images || "/placeholder.png"}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* INFO */}
                <div className="flex-1">
                  <h3 className="text-sm font-semibold line-clamp-1">
                    {item.name}
                  </h3>

                  <p className="text-green-600 font-medium text-sm">
                    ${item.price}
                  </p>

                  {/* QUANTITY */}
                  <div className="flex items-center border rounded-md w-fit mt-1">
                    <button
                      onClick={() => handleDecrement(item)}
                      className="px-2 py-1"
                    >
                      -
                    </button>

                    <span className="px-3 text-sm">{item.quantity}</span>

                    <button
                      onClick={() => handleIncrement(item)}
                      className="px-2 py-1"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* DELETE */}
                <button
                  onClick={() => handleDelete(item)}
                  className="text-red-500"
                >
                  <Trash size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* FOOTER */}
        <div className="border-t pt-4 mt-4 space-y-3">
          {/* TOTAL */}
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-green-600">${total || 0}</span>
          </div>

          {/* CHECKOUT */}
          <Button
            onClick={handleCheckout}
            className="w-full bg-black text-white hover:bg-gray-800"
          >
            Checkout
          </Button>

          {/* CLOSE */}
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setOpen(false)}
          >
            Continue Shopping
          </Button>
        </div>
      </SheetContent>
      <Login open={loginOpen} setOpen={setLoginOpen}/>
    </Sheet>
  );
};

export default Cart;
