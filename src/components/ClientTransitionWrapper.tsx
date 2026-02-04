"use client";

import dynamic from "next/dynamic";

// Dynamic import PageTransition to reduce initial bundle (not critical for first paint)
const PageTransition = dynamic(
    () => import("@/components/PageTransition"),
    { ssr: false }
);

interface ClientTransitionWrapperProps {
    children: React.ReactNode;
}

export default function ClientTransitionWrapper({ children }: ClientTransitionWrapperProps) {
    return <PageTransition>{children}</PageTransition>;
}
