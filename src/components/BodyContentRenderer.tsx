"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { RichText } from "@/components/RichText";
import type { BusinessLandscapeIssue, Media } from "@/payload-types";

interface BodyContentProps {
  bodyContent?: BusinessLandscapeIssue["bodyContent"];
}

interface BodyContentBlock {
  blockType: string;
  id?: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content?: any; // Rich text content from Payload CMS
  image?: string | Media;
  caption?: string | null;
  layout?: "textLeft" | "imageLeft" | null;
  imageCaption?: string | null;
  buttonText?: string | null;
  buttonUrl?: string | null;
  buttonStyle?: "primary" | "secondary" | "dark" | null;
  openInNewTab?: boolean | null;
}

// Type guard for Media objects
const isMediaObject = (
  media: string | Media | null | undefined
): media is Media => {
  return (
    media !== null && typeof media !== "string" && typeof media === "object"
  );
};

export default function BodyContentRenderer({ bodyContent }: BodyContentProps) {
  if (!bodyContent || !Array.isArray(bodyContent) || bodyContent.length === 0) {
    return null;
  }

  const renderBlock = (block: BodyContentBlock, index: number) => {
    const blockVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { delay: index * 0.1 },
      },
    };

    switch (block.blockType) {
      case "textBlock":
        return (
          <motion.div
            key={`text-${index}`}
            className="mb-10"
            variants={blockVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 p-10 overflow-hidden rounded-lg border border-gray-200/50">
              <div className="prose prose-xl prose-gray max-w-none">
                <RichText
                  data={block.content}
                  className="text-gray-700 leading-relaxed"
                />
              </div>
            </div>
          </motion.div>
        );

      case "imageBlock":
        return (
          <motion.div
            key={`image-${index}`}
            className="mb-10"
            variants={blockVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 p-10 overflow-hidden rounded-lg border border-gray-200/50">
              {isMediaObject(block.image) && block.image.url && (
                <div className="relative w-full">
                  <div className="relative overflow-hidden rounded-lg shadow-md bg-white p-4">
                    <Image
                      src={block.image.url}
                      alt={block.image.alt || "Content image"}
                      width={800}
                      height={600}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw"
                      className="object-contain w-full h-auto rounded-lg"
                    />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        );

      case "textImageBlock":
        const isTextLeft = block.layout === "textLeft";
        return (
          <motion.div
            key={`textimage-${index}`}
            className="mb-10"
            variants={blockVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 p-10 overflow-hidden rounded-lg border border-gray-200/50">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Text Content */}
                <div
                  className={`${isTextLeft ? "lg:order-1" : "lg:order-2"} flex items-center`}
                >
                  <div className="prose prose-lg prose-gray max-w-none">
                    <RichText
                      data={block.content}
                      className="text-gray-700 leading-relaxed"
                    />
                  </div>
                </div>

                {/* Image Content */}
                <div className={`${isTextLeft ? "lg:order-2" : "lg:order-1"}`}>
                  {isMediaObject(block.image) && block.image.url && (
                    <div className="relative">
                      <div className="relative overflow-hidden rounded-lg shadow-md bg-white p-4">
                        <Image
                          src={block.image.url}
                          alt={block.image.alt || "Content image"}
                          width={600}
                          height={450}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-contain w-full h-auto rounded-lg"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case "buttonBlock":
        const getButtonClasses = (style: string) => {
          switch (style) {
            case "primary":
              return "bg-gradient-to-r from-kapita-1 to-kapita-2 hover:from-kapita-2 hover:to-kapita-1 text-white shadow-lg hover:shadow-xl";
            case "secondary":
              return "border-2 border-kapita-1 text-kapita-1 hover:bg-kapita-1 hover:text-white bg-white shadow-md hover:shadow-lg";
            case "dark":
              return "bg-gray-900 hover:bg-gray-800 text-white shadow-lg hover:shadow-xl";
            default:
              return "bg-gradient-to-r from-kapita-1 to-kapita-2 hover:from-kapita-2 hover:to-kapita-1 text-white shadow-lg hover:shadow-xl";
          }
        };

        return (
          <motion.div
            key={`button-${index}`}
            className="mb-10"
            variants={blockVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 p-10 overflow-hidden text-center rounded-lg border border-gray-200/50">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
              >
                <Link
                  href={block.buttonUrl || "#"}
                  target={block.openInNewTab ? "_blank" : "_self"}
                  rel={block.openInNewTab ? "noopener noreferrer" : undefined}
                  className={`inline-flex items-center px-10 py-5 font-semibold text-lg rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 ${getButtonClasses(block.buttonStyle || "primary")}`}
                >
                  {block.buttonText || "Button"}
                  {block.openInNewTab && (
                    <svg
                      className="w-5 h-5 ml-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  )}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      className="mb-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {bodyContent.map((block, index) => renderBlock(block, index))}
      </motion.div>
    </motion.div>
  );
}
