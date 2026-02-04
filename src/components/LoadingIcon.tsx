import React from "react";
import { Icon } from "@iconify/react";

interface LoadingIconProps {
  size?: "small" | "medium" | "large" | "fullscreen";
  className?: string;
}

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

  return (
    <div className={`${containerClasses[size]} ${className}`}>
      <Icon
        icon="codex:loader"
        width={
          size === "small"
            ? "16"
            : size === "medium"
            ? "24"
            : size === "large"
            ? "32"
            : "40"
        }
        height={
          size === "small"
            ? "16"
            : size === "medium"
            ? "24"
            : size === "large"
            ? "32"
            : "40"
        }
        className="animate-spin"
      />
    </div>
  );
};

export default LoadingIcon;
