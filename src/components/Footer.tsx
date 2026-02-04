"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";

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
          <Icon icon={props.icon} className="h-4 w-4" />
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
          <Icon icon={props.icon} className="h-5 w-5" />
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
          <Icon icon="simple-icons:x" className="h-5 w-5" />
        </Link>
      </div>
    );
  };

  return (
    <footer className="bg-footer-background pt-12">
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
