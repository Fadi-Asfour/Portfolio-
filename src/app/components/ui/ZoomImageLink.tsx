"use client";

import Image from "next/image";
import Link from "next/link";
import { FaExpand } from "react-icons/fa";

interface ZoomImageLinkProps {
  src: string;
  alt: string;
  title?: string;
  backHref?: string;
  width?: number;
  height?: number;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export default function ZoomImageLink({
  src,
  alt,
  title,
  backHref = "/#projects",
  width = 1000,
  height = 1000,
  className = "h-full w-full object-contain",
  containerClassName = "relative flex h-full w-full items-center justify-center",
  priority = false,
  sizes,
}: ZoomImageLinkProps) {
  const viewerHref = `/image-viewer?src=${encodeURIComponent(src)}&title=${encodeURIComponent(title || alt)}&back=${encodeURIComponent(backHref)}`;

  return (
    <Link
      href={viewerHref}
      aria-label={`View and zoom ${title || alt}`}
      className={`group/zoom relative overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${containerClassName}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        className={`transition-transform duration-300 group-hover/zoom:scale-[1.03] ${className}`}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 bottom-2.5 flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-1 text-xs font-medium text-slate-100 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover/zoom:opacity-100"
      >
        <FaExpand className="h-3 w-3 text-primary" />
        <span>Zoom</span>
      </span>
    </Link>
  );
}