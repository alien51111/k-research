"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Static SVG icons to avoid runtime Iconify API calls (improves LCP)
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

export default function Footer() {
  function MenuButton(props: {
    label: string;
    onClick: () => void;
    children: React.ReactNode;
  }) {
    return (
      <button
        type="button"
        aria-label={props.label}
        onClick={props.onClick}
        className="relative inline-flex items-center justify-center h-10 w-10 rounded-full border border-neutral-border-primary bg-footer-background text-footer-text hover:text-footer-link hover:border-primary transition focus:outline-none focus:ring-2 focus:ring-primary/40"
      >
        {props.children}
      </button>
    );
  }

  function Dropdown(props: {
    isOpen: boolean;
    title: string;
    children: React.ReactNode;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    align?: "up" | "down";
    widthClass?: string;
  }) {
    if (!props.isOpen) return null;
    const alignUp = props.align !== "down";
    return (
      <div
        className={`${alignUp ? "bottom-full mb-1" : "top-full mt-1"
          } absolute left-1/2 -translate-x-1/2 z-30 ${props.widthClass ?? "w-56"
          } rounded-lg border border-neutral-border-primary bg-footer-background/95 backdrop-blur-sm p-2.5 shadow-xl will-change-transform transition-all duration-150 ease-out`}
        onMouseEnter={props.onMouseEnter}
        onMouseLeave={props.onMouseLeave}
      >
        <span
          className={`pointer-events-none absolute left-1/2 ${alignUp
            ? "bottom-0 translate-y-1/2 border-b border-r"
            : "top-0 -translate-y-1/2 border-t border-l"
            } -translate-x-1/2 h-3 w-3 rotate-45 bg-footer-background border-neutral-border-primary`}
        ></span>
        <div className="mb-1.5 px-1">
          <p className="text-[11px] font-semibold tracking-wide text-footer-text-secondary">
            {props.title}
          </p>
        </div>
        <div className="grid gap-1">{props.children}</div>
      </div>
    );
  }

  function AccountOption(props: {
    href: string;
    label: string;
    icon: string;
    brand?: "instagram" | "linkedin" | "tiktok";
    onSelect: () => void;
  }) {
    const base =
      "flex items-center gap-2.5 rounded-md border bg-footer-background px-2.5 py-1.5 text-[13px] transition shadow-sm";
    const brandClasses =
      props.brand === "instagram"
        ? "border-pink-100 hover:bg-gradient-to-r hover:from-pink-500 hover:to-rose-500 hover:text-white"
        : props.brand === "linkedin"
          ? "border-sky-100 hover:bg-sky-600 hover:text-white"
          : props.brand === "tiktok"
            ? "border-neutral-border-primary hover:bg-brand-black hover:text-white"
            : "border-neutral-border-primary hover:bg-neutral-background-muted";

    return (
      <Link
        href={props.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={props.onSelect}
        className={`${base} ${brandClasses}`}
      >
        <span className="inline-flex h-5 w-5 items-center justify-center">
          {props.brand === "instagram" && <InstagramIcon className="h-4 w-4" />}
          {props.brand === "linkedin" && <LinkedInIcon className="h-4 w-4" />}
          {props.brand === "tiktok" && <TikTokIcon className="h-4 w-4" />}
        </span>
        <span className="flex-1 text-left">{props.label}</span>
        <span className="text-[11px] opacity-60">↗</span>
      </Link>
    );
  }

  function SocialPopover(props: {
    label: string;
    icon: string;
    title: string;
    brand: "instagram" | "linkedin" | "tiktok";
    items: { href: string; label: string }[];
    activeKey: null | "instagram" | "linkedin" | "tiktok";
    setActiveKey: (key: null | "instagram" | "linkedin" | "tiktok") => void;
    align?: "up" | "down";
  }) {
    const { activeKey, brand, setActiveKey } = props;
    const rootRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
      function handleClickOutside(e: MouseEvent) {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
          if (activeKey === brand) setActiveKey(null);
        }
      }
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, [activeKey, brand, setActiveKey]);

    const isOpen = activeKey === brand;

    return (
      <div className="relative" ref={rootRef}>
        <MenuButton
          label={props.label}
          onClick={() => setActiveKey(isOpen ? null : brand)}
        >
          {brand === "instagram" && <InstagramIcon className="h-5 w-5" />}
          {brand === "linkedin" && <LinkedInIcon className="h-5 w-5" />}
          {brand === "tiktok" && <TikTokIcon className="h-5 w-5" />}
        </MenuButton>
        <Dropdown
          isOpen={isOpen}
          title={props.title}
          align={props.align ?? "up"}
          widthClass="w-56"
        >
          {props.items.map((item) => (
            <AccountOption
              key={`${brand}-${item.label}`}
              href={item.href}
              label={item.label}
              icon={`simple-icons:${brand}`}
              brand={brand}
              onSelect={() => setActiveKey(null)}
            />
          ))}
        </Dropdown>
      </div>
    );
  }

  const SocialIconsRow = () => {
    const [activeKey, setActiveKey] = useState<
      null | "instagram" | "linkedin" | "tiktok"
    >(null);

    return (
      <div className="relative flex items-center justify-center md:justify-start gap-3">
        <SocialPopover
          label="Open Instagram accounts"
          icon="simple-icons:instagram"
          title="Instagram accounts"
          brand="instagram"
          items={[
            {
              href: "https://www.instagram.com/idata.iq?igsh=eG5jOG5hbHB3bDZ0",
              label: "iData IQ",
            },
            {
              href: "https://www.instagram.com/bizlandscape?igsh=MTlidTFmYnZldTF2OQ==",
              label: "Business Landscape",
            },
          ]}
          activeKey={activeKey}
          setActiveKey={setActiveKey}
        />
        <SocialPopover
          label="Open LinkedIn accounts"
          icon="simple-icons:linkedin"
          title="LinkedIn pages"
          brand="linkedin"
          items={[
            {
              href: "https://www.linkedin.com/showcase/business-landscape-magazine/",
              label: "Business Landscape Magazine",
            },
            {
              href: "https://www.linkedin.com/company/idata-iq/",
              label: "iData IQ",
            },
            {
              href: "https://www.linkedin.com/company/kapita-research/",
              label: "KAPITA Research",
            },
          ]}
          activeKey={activeKey}
          setActiveKey={setActiveKey}
        />
        <SocialPopover
          label="Open TikTok accounts"
          icon="simple-icons:tiktok"
          title="TikTok accounts"
          brand="tiktok"
          items={[
            {
              href: "https://www.tiktok.com/@bizlandscape?is_from_webapp=1&sender_device=pc",
              label: "Business Landscape",
            },
          ]}
          activeKey={activeKey}
          setActiveKey={setActiveKey}
        />
        {/* X (Twitter) - Direct link */}
        <Link
          href="https://x.com/kapitaresearch?s=21"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow us on X (Twitter)"
          className="relative inline-flex items-center justify-center h-10 w-10 rounded-full border border-neutral-border-primary bg-footer-background text-footer-text hover:text-footer-link hover:border-primary transition focus:outline-none focus:ring-2 focus:ring-primary/40"
        >
          <XIcon className="h-5 w-5" />
        </Link>
      </div>
    );
  };

  return (
    <footer className="bg-footer-background pt-12 min-h-[280px]">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          <div className="flex justify-center md:justify-start">
            <div className="flex flex-col items-center w-full">
              <Link href="/" className="flex flex-col items-center">
                <Image
                  src="/logo01.png"
                  alt="Kapita Logo"
                  width={200}
                  height={200}
                  className="h-20 w-full transition-all"
                />
              </Link>
              <div className="mt-3">
                <SocialIconsRow />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 text-footer-text">
              Quick Links
            </h3>
            <div className="space-y-4">
              <Link
                href="/services"
                className="block text-footer-text-secondary hover:text-footer-link transition-colors duration-200"
              >
                Services
              </Link>
              <Link
                href="/publications"
                className="block text-footer-text-secondary hover:text-footer-link transition-colors duration-200"
              >
                Publications
              </Link>
              {/* <Link
                href="/business-landscape"
                className="block text-footer-text-secondary hover:text-footer-link transition-colors duration-200"
              >
                Business Landscape
              </Link> */}
              <Link
                href="/contact"
                className="block text-footer-text-secondary hover:text-footer-link transition-colors duration-200"
              >
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-footer-text">Contact</h3>
            <address className="not-italic text-footer-text-secondary">
              <p>Iraq, Baghdad</p>
              <p className="mt-2">Email: inquiry@kapitaresearch.com</p>
              {/* <p className="mt-2">Phone: +964 123 456 789</p> */}
            </address>
          </div>

        </div>

        <div className="border-t mt-5 py-4 text-sm border-neutral-border-primary text-center text-footer-text-secondary">
          <p>
            © {new Date().getFullYear()} KAPITA Research. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
