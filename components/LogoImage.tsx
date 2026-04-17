"use client";

import Image from "next/image";
import { useState } from "react";

interface LogoImageProps {
  src: string;
  alt: string;
  fallback: string;
  fallbackColor: string;
  size?: number;
}

export default function LogoImage({
  src,
  alt,
  fallback,
  fallbackColor,
  size = 48,
}: LogoImageProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`w-12 h-12 rounded-xl ${fallbackColor} flex items-center justify-center text-white text-xs font-bold shadow-lg border border-white/10`}
      >
        {fallback}
      </div>
    );
  }

  return (
    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-lg border border-white/10 overflow-hidden p-1">
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="object-contain w-full h-full"
        onError={() => setError(true)}
      />
    </div>
  );
}
