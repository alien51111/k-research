"use client";

import dynamic from "next/dynamic";

// Dynamic import PageTransition - ssr: false is required to prevent hydration mismatch
// with framer-motion animations. The content inside will still be server-rendered.
const PageTransition = dynamic(
    () => import("@/components/PageTransition"),
    {
        ssr: false,
        loading: () => null
    }
);

interface ClientTransitionWrapperProps {
    children: React.ReactNode;
}

export default function ClientTransitionWrapper({ children }: ClientTransitionWrapperProps) {
    return <PageTransition>{children}</PageTransition>;
}
