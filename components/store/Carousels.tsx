import React from "react";
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import img from "@/public/hero.jpg";

const slides = [
  { id: 1, image: img },
  { id: 2, image: img },
  { id: 3, image: img },
];

const Carousels = () => {
  return (
    <div className="w-full px-3 sm:px-6 md:px-20 lg:px-40 pt-4 sm:pt-6">

      <Carousel className="relative w-full">

        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.id}>

              {/* CARD WRAPPER */}
              <div className="relative w-full h-[220px] sm:h-[320px] md:h-[450px] lg:h-[550px] overflow-hidden rounded-xl sm:rounded-2xl shadow-md">

                <Image
                  src={slide.image}
                  alt={`slide-${slide.id}`}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

            </CarouselItem>
          ))}
        </CarouselContent>

        {/* NAV BUTTONS (HIDDEN ON MOBILE) */}
        <CarouselPrevious className="hidden sm:flex left-2" />
        <CarouselNext className="hidden sm:flex right-2" />

      </Carousel>
    </div>
  );
};

export default Carousels;