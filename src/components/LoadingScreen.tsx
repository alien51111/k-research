"use client";

import React from "react";
import { Icon } from "@iconify/react/dist/iconify.js";

interface LoadingScreenProps {
  loadingText?: string;
}

export default function LoadingScreen({
  loadingText = "Loading...",
}: LoadingScreenProps) {
  return (
    <section className="relative overflow-hidden flex flex-col items-center justify-center min-h-[300px]">
      <Icon
        icon="codex:loader"
        width="50"
        height="50"
        className="text-kapita-1"
      />
      <p className="text-kapita-1">{loadingText}</p>
    </section>
  );
}
