"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import AnimatedText from "./animated-text";

const heroSlides = [
  {
    image: PlaceHolderImages.find((img) => img.id === "hero-1")!,
    content: (
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold text-white drop-shadow-lg">
          Estate Vision
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-white/90 drop-shadow-md">
          Crafting Architectural Marvels for a Visionary Tomorrow
        </p>
      </div>
    ),
  },
  {
    image: PlaceHolderImages.find((img) => img.id === "hero-2")!,
    content: (
      <AnimatedText
        baseText="Elegance in Every Detail"
        className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold text-white"
      />
    ),
  },
  {
    image: PlaceHolderImages.find((img) => img.id === "hero-3")!,
    content: (
       <AnimatedText
        baseText="Your Future Home Awaits"
        className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold text-white"
      />
    ),
  },
    {
    image: PlaceHolderImages.find((img) => img.id === "project-5")!,
    content: (
       <AnimatedText
        baseText="Live Beyond Luxury"
        className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold text-white"
      />
    ),
  },
];

export default function HeroSlider() {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] lg:h-screen overflow-hidden p-0">
      <Carousel
        className="w-full h-full"
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: true,
          }),
        ]}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {heroSlides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative w-full h-full">
                <Image
                  src={slide.image.imageUrl}
                  alt={slide.image.description}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  data-ai-hint={slide.image.imageHint}
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="container mx-auto px-4">{slide.content}</div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <CarouselPrevious className="relative left-0 translate-y-0 text-white border-white/50 hover:bg-white/20" />
            <CarouselNext className="relative right-0 translate-y-0 text-white border-white/50 hover:bg-white/20" />
        </div>
      </Carousel>
    </section>
  );
}
