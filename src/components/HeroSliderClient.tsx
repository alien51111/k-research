"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
// Import custom slider styles
import "@/styles/slider.css";

// Custom hook for responsive dots grid
const useDotsGrid = () => {
    const [gridConfig, setGridConfig] = useState({
        columns: 8,
        rows: 8,
        dotSize: 4.5,
        gap: 16,
    });

    useEffect(() => {
        const updateGridConfig = () => {
            const width = window.innerWidth;

            if (width <= 425) {
                setGridConfig({ columns: 6, rows: 6, dotSize: 4.5, gap: 70 });
            } else if (width < 640) {
                setGridConfig({ columns: 7, rows: 6, dotSize: 4.5, gap: 70 });
            } else if (width < 768) {
                setGridConfig({ columns: 9, rows: 7, dotSize: 4.5, gap: 50 });
            } else if (width < 1024) {
                setGridConfig({ columns: 10, rows: 8, dotSize: 4.5, gap: 45 });
            } else if (width < 1280) {
                setGridConfig({ columns: 7, rows: 9, dotSize: 4.5, gap: 40 });
            } else {
                setGridConfig({ columns: 9, rows: 10, dotSize: 4.5, gap: 65 });
            }
        };

        updateGridConfig();
        window.addEventListener("resize", updateGridConfig);
        return () => window.removeEventListener("resize", updateGridConfig);
    }, []);

    return gridConfig;
};

export interface HeroSlideData {
    id: string;
    title: string;
    titleColor: string;
    backgroundColor: string;
    image: {
        url: string;
    };
    imagePosition: "left" | "right";
    contentPosition: string;
    dotsBackgroundColor: string;
    dotsColor: string;
    buttonGroup: {
        buttonText: string;
        buttonUrl: string;
        buttonTextColor: string;
        buttonBackgroundColor: string;
    };
}

interface HeroSliderClientProps {
    slides: HeroSlideData[];
}

export default function HeroSliderClient({ slides }: HeroSliderClientProps) {
    const swiperRef = useRef<SwiperType | undefined>(undefined);
    const { columns, rows, dotSize, gap } = useDotsGrid();

    const goNext = () => swiperRef.current?.slideNext();
    const goPrev = () => swiperRef.current?.slidePrev();

    if (slides.length === 0) {
        return (
            <div className="relative h-screen mt-16 md:mt-20 z-10">
                <div className="relative min-h-[400px] h-[calc(100vh-80px)] max-h-[800px] bg-neutral-background-secondary flex items-center justify-center">
                    <div className="text-xl text-neutral-text-secondary">
                        No slides available
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="relative h-screen mt-16 md:mt-20 mx-auto">
            <Swiper
                onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                }}
                modules={[Autoplay, EffectFade, Navigation, Pagination]}
                effect="fade"
                speed={1000}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                pagination={{ clickable: true, el: ".swiper-pagination" }}
                loop={true}
                className="hero-slider"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div
                            className="relative min-h-[400px] h-[calc(100vh-80px)] max-h-[800px] flex flex-col lg:flex-row"
                            style={{ backgroundColor: slide.backgroundColor }}
                        >
                            <div
                                className={`relative w-full h-[50%] lg:h-full lg:w-1/2 overflow-hidden ${slide.imagePosition === "right" ? "lg:order-2" : "lg:order-1"
                                    }`}
                            >
                                <Image
                                    src={slide.image.url}
                                    alt={slide.title}
                                    fill
                                    priority
                                    fetchPriority="high"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw"
                                    className="object-cover"
                                />
                            </div>
                            <div
                                className={`w-full h-[50%] lg:h-full lg:w-1/2 ${slide.imagePosition === "right" ? "lg:order-1" : "lg:order-2"
                                    }`}
                                style={{ backgroundColor: slide.backgroundColor }}
                            >
                                {/* small screen */}
                                <div className="relative h-full lg:hidden">
                                    <div className="container mx-auto absolute inset-0 flex items-center justify-center px-10 ">
                                        <div
                                            className={`grid w-full absolute h-full  pl-[36px] sm:pl-[44px] md:pl-[52px]`}
                                            style={{
                                                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                                                gridTemplateRows: `repeat(${rows}, 1fr)`,
                                                gap: `${gap}px`,
                                                paddingTop: `20px`,
                                            }}
                                        >
                                            {Array.from({ length: columns * rows }).map((_, i) => (
                                                <div
                                                    key={i}
                                                    className="relative flex items-center justify-center rounded-full"
                                                    style={{
                                                        width: `${dotSize}px`,
                                                        height: `${dotSize}px`,
                                                        backgroundColor: slide.dotsColor,
                                                    }}
                                                ></div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Content small screen */}
                                    <div
                                        className={`relative h-full flex items-center justify-center p-4 sm:p-6 lg:p-8 ${slide.contentPosition === "center"
                                            ? "items-center"
                                            : slide.contentPosition.includes("top")
                                                ? "items-start pt-8 sm:pt-12 lg:pt-16"
                                                : "items-end pb-8 sm:pb-12 lg:pb-16"
                                            } ${slide.contentPosition.includes("left")
                                                ? "justify-start"
                                                : slide.contentPosition.includes("right")
                                                    ? "justify-end"
                                                    : "justify-center"
                                            }`}
                                    >
                                        <div className="relative z-10">
                                            <div
                                                className="absolute inset-0 bg-opacity-95"
                                                style={{
                                                    backgroundColor: slide.backgroundColor,
                                                    clipPath: "inset(0)",
                                                }}
                                            />
                                            <div className="relative z-20 px-6 sm:px-8 lg:px-12 py-6 sm:py-8 max-w-md md:max-w-lg lg:max-w-sm xl:max-w-md">
                                                <h1
                                                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 lg:mb-8"
                                                    style={{ color: slide.titleColor }}
                                                >
                                                    {slide.title}
                                                </h1>
                                                <Link
                                                    href={slide.buttonGroup.buttonUrl}
                                                    className="inline-block px-6 py-3 sm:px-8 sm:py-4 font-medium transition text-sm sm:text-base"
                                                    style={{
                                                        color: slide.buttonGroup.buttonTextColor,
                                                        backgroundColor:
                                                            slide.buttonGroup.buttonBackgroundColor,
                                                    }}
                                                >
                                                    {slide.buttonGroup.buttonText}
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* large screen */}
                                <div
                                    className={`container mx-auto lg:right-0 inset-0 h-[50%] lg:bottom-0 lg:absolute lg:h-full hidden lg:block`}
                                >
                                    {/* Content large screen */}
                                    <div
                                        className={`h-full flex items-center justify-center p-4 sm:p-6 lg:p-8 absolute ${slide.contentPosition === "center"
                                            ? "items-center"
                                            : slide.contentPosition.includes("top")
                                                ? "items-start pt-8 sm:pt-12 lg:pt-16"
                                                : "items-end pb-8 sm:pb-12 lg:pb-16"
                                            } ${slide.imagePosition.includes("left")
                                                ? "right-0"
                                                : slide.imagePosition.includes("right")
                                                    ? "left-0"
                                                    : "left-0"
                                            }`}
                                    >
                                        <div className="relative z-10">
                                            <div
                                                className="absolute inset-0 bg-opacity-95"
                                                style={{
                                                    backgroundColor: slide.backgroundColor,
                                                    clipPath: "inset(0)",
                                                }}
                                            />
                                            <div className="relative z-20 px-6 sm:px-8 lg:px-12 py-6 sm:py-8">
                                                <h1
                                                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 lg:mb-8 max-w-md md:max-w-lg lg:max-w-sm xl:max-w-md"
                                                    style={{ color: slide.titleColor }}
                                                >
                                                    {slide.title}
                                                </h1>
                                                <Link
                                                    href={slide.buttonGroup.buttonUrl}
                                                    className="inline-block px-6 py-3 sm:px-8 sm:py-4 font-medium transition text-sm sm:text-base"
                                                    style={{
                                                        color: slide.buttonGroup.buttonTextColor,
                                                        backgroundColor:
                                                            slide.buttonGroup.buttonBackgroundColor,
                                                    }}
                                                >
                                                    {slide.buttonGroup.buttonText}
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* div for dots */}
                                    <div
                                        className={`grid w-full lg:w-1/2 absolute h-full lg:pl-[60px] xl:pl-[68px] 2xl:pl-[84px] ${slide.imagePosition === "right"
                                            ? "lg:left-0"
                                            : "lg:right-0"
                                            }`}
                                        style={{
                                            gridTemplateColumns: `repeat(${columns}, 1fr)`,
                                            gridTemplateRows: `repeat(${rows}, 1fr)`,
                                            gap: `${gap}px`,
                                            paddingTop: "20px",
                                        }}
                                    >
                                        {Array.from({ length: columns * rows }).map((_, i) => (
                                            <div
                                                key={i}
                                                className="relative flex items-center justify-center rounded-full"
                                                style={{
                                                    width: `${dotSize}px`,
                                                    height: `${dotSize}px`,
                                                    backgroundColor: slide.dotsColor,
                                                }}
                                            ></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Navigation Buttons */}
            <div className="absolute left-2 sm:left-4 right-2 sm:right-4 top-[35%] lg:top-1/2 -translate-y-1/2 z-10 flex justify-between pointer-events-none">
                <button
                    onClick={goPrev}
                    className="cursor-pointer w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-brand-black/10 hover:bg-brand-black/20 backdrop-blur-sm rounded-full text-brand-black pointer-events-auto transition-all duration-200 hover:scale-105"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 19.5L8.25 12l7.5-7.5"
                        />
                    </svg>
                </button>
                <button
                    onClick={goNext}
                    className="cursor-pointer w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-brand-black/10 hover:bg-brand-black/20 backdrop-blur-sm rounded-full text-brand-black pointer-events-auto transition-all duration-200 hover:scale-105"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M8.25 4.5l7.5 7.5-7.5 7.5"
                        />
                    </svg>
                </button>
            </div>

            <div className="swiper-pagination" />
        </div>
    );
}
