"use client";

import React, { useRef, useEffect } from "react";
import { RichText as RichTextConverter } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { getTextDirection, getDirectionClasses } from "@/utils/textDirection";

interface RichTextProps {
  data: SerializedEditorState;
  className?: string;
}

export function RichText({ data, className }: RichTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Apply direction to specific elements after rendering
    const applyDirectionToElements = () => {
      const container = containerRef.current;
      if (!container) return;

      // Get all paragraphs, headings, list items, and blockquotes
      const elements = container.querySelectorAll(
        "p, h1, h2, h3, h4, h5, h6, li, blockquote, .rich-text-paragraph"
      );

      elements.forEach((element) => {
        const textContent = element.textContent || "";
        if (textContent.trim()) {
          const direction = getTextDirection(textContent);
          const directionClasses = getDirectionClasses(direction);

          // Apply direction attribute
          (element as HTMLElement).dir = direction;

          // Apply text alignment class
          element.classList.remove("text-left", "text-right");
          element.classList.add(directionClasses.split(" ")[0]); // Get first class

          // Apply inline styles for better compatibility
          (element as HTMLElement).style.direction = direction;
          (element as HTMLElement).style.textAlign =
            direction === "rtl" ? "right" : "left";
        }
      });

      // Handle lists separately to ensure proper direction
      const lists = container.querySelectorAll("ul, ol");
      lists.forEach((list) => {
        const textContent = list.textContent || "";
        if (textContent.trim()) {
          const direction = getTextDirection(textContent);
          (list as HTMLElement).dir = direction;
          (list as HTMLElement).style.direction = direction;
        }
      });
    };

    // Apply direction immediately after mount
    const timer = setTimeout(applyDirectionToElements, 0);

    // Also apply after any potential content changes
    const observer = new MutationObserver(applyDirectionToElements);
    observer.observe(containerRef.current, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [data]);

  if (!data) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`prose prose-lg prose-gray max-w-none directional-rich-text ${className || ""
        }`}
    >
      <RichTextConverter
        data={data}
        converters={({ defaultConverters }) => ({
          ...defaultConverters,
          paragraph: ({ node, nodesToJSX }) => (
            <div className="mb-4 relative rich-text-paragraph">
              {nodesToJSX({ nodes: node.children })}
            </div>
          ),
          heading: ({ node, nodesToJSX }) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const Tag = node.tag as any;
            return (
              <Tag className="font-bold mb-4">
                {nodesToJSX({ nodes: node.children })}
              </Tag>
            );
          },
          quote: ({ node, nodesToJSX }) => (
            <blockquote className="border-l-4 border-gray-300 pl-4 italic my-4">
              {nodesToJSX({ nodes: node.children })}
            </blockquote>
          ),
        })}
      />
    </div>
  );
}
