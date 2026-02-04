"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface AnimatedLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
  onClick?: () => void;
}

export default function AnimatedLink({
  href,
  children,
  className = "",
  activeClassName = "",
  onClick,
}: AnimatedLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  // Combine the base class with the active class if the link is active
  const combinedClassName = `${className} ${
    isActive ? activeClassName : ""
  }`.trim();

  return (
    <Link
      href={href}
      className={combinedClassName}
      onClick={() => {
        // Add a small delay to allow the transition animation to start
        if (onClick) {
          onClick();
        }
      }}
    >
      {children}
    </Link>
  );
}
