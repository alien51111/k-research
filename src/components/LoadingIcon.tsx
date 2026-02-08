import React from "react";

interface LoadingIconProps {
  size?: "small" | "medium" | "large" | "fullscreen";
  className?: string;
}

// Static SVG loader to avoid Iconify API calls (improves LCP)
const SpinnerSvg = ({ width, height }: { width: string; height: string }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="animate-spin"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

const LoadingIcon = ({
  size = "fullscreen",
  className = "",
}: LoadingIconProps) => {
  const containerClasses = {
    small: "flex items-center justify-center p-1",
    medium: "flex items-center justify-center p-2",
    large: "flex items-center justify-center p-3",
    fullscreen: "flex items-center justify-center h-screen",
  };

  const dimensions = {
    small: "16",
    medium: "24",
    large: "32",
    fullscreen: "40",
  };

  return (
    <div className={`${containerClasses[size]} ${className}`}>
      <SpinnerSvg width={dimensions[size]} height={dimensions[size]} />
    </div>
  );
};

export default LoadingIcon;
