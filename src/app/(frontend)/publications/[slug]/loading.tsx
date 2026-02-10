import React from 'react';

export default function Loading() {
    return (
        <div className="animate-pulse">
            {/* Hero Section */}
            <section className="mt-16 md:mt-20 py-12">
                <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-20 items-center">
                        {/* Right Column (mobile first): Cover image Placeholder */}
                        <div className="order-1 lg:order-2 lg:col-span-2">
                            <div className="relative w-full aspect-[2/3] bg-gray-200 rounded-2xl shadow-lg"></div>
                        </div>

                        {/* Left Column: Content Placeholder */}
                        <div className="order-2 lg:order-1 lg:col-span-3 space-y-6">
                            {/* Back button */}
                            <div className="h-4 w-24 bg-gray-200 rounded"></div>

                            {/* Metadata badges */}
                            <div className="flex gap-3">
                                <div className="h-8 w-32 bg-gray-200 rounded"></div>
                                <div className="h-8 w-24 bg-gray-200 rounded"></div>
                            </div>

                            {/* Title */}
                            <div className="space-y-3">
                                <div className="h-12 w-full bg-gray-200 rounded"></div>
                                <div className="h-12 w-3/4 bg-gray-200 rounded"></div>
                            </div>

                            {/* Tags */}
                            <div className="flex gap-2">
                                <div className="h-6 w-16 bg-gray-200 rounded"></div>
                                <div className="h-6 w-20 bg-gray-200 rounded"></div>
                            </div>

                            {/* Date / Author */}
                            <div className="flex gap-6">
                                <div className="h-5 w-32 bg-gray-200 rounded"></div>
                                <div className="h-5 w-40 bg-gray-200 rounded"></div>
                            </div>

                            {/* Description Excerpt */}
                            <div className="space-y-2 mt-6">
                                <div className="h-4 w-full bg-gray-200 rounded"></div>
                                <div className="h-4 w-full bg-gray-200 rounded"></div>
                                <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content Skeleton */}
            <section className="py-16">
                <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Left Column - Details */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Overview Box */}
                            <div className="bg-gray-50 p-8 rounded shadow-sm">
                                <div className="h-6 w-48 bg-gray-200 rounded mb-6"></div>
                                <div className="space-y-3">
                                    <div className="h-4 w-full bg-gray-200 rounded"></div>
                                    <div className="h-4 w-full bg-gray-200 rounded"></div>
                                    <div className="h-4 w-full bg-gray-200 rounded"></div>
                                    <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                                </div>
                            </div>

                            {/* Body Text Placeholders */}
                            <div className="bg-white p-8 rounded shadow-sm space-y-4">
                                <div className="h-6 w-40 bg-gray-200 rounded mb-4"></div>
                                <div className="h-4 w-full bg-gray-200 rounded"></div>
                                <div className="h-4 w-full bg-gray-200 rounded"></div>
                                <div className="h-4 w-full bg-gray-200 rounded"></div>
                            </div>
                        </div>

                        {/* Right Column - Sidebar */}
                        <div className="lg:col-span-1 space-y-8">
                            <div className="bg-white p-8 shadow-sm border border-gray-100 rounded sticky top-24">
                                <div className="h-6 w-40 bg-gray-200 rounded mb-6"></div>

                                {/* Document Download Placeholder */}
                                <div className="h-16 w-full bg-gray-200 rounded mb-4"></div>

                                <div className="border-t border-gray-200 pt-6 space-y-3">
                                    <div className="h-12 w-full bg-gray-200 rounded"></div>
                                    <div className="h-12 w-full bg-gray-200 rounded"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
