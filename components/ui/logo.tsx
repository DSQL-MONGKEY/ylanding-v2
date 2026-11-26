import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/format";

const asset = {
  src: "/brand/yellow-fiber-wordmark.webp",
  width: 1600,
  height: 291,
  alt: "Yellow Fiber"
} as const;

export function Logo({
  className,
  asLink = true,
  eager = false,
  preload = false
}: {
  className?: string;
  asLink?: boolean;
  eager?: boolean;
  preload?: boolean;
}) {
  const image = (
    <Image
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={asset.alt}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      preload={preload}
      className={cn("max-w-full select-none", className)}
    />
  );

  if (!asLink) return image;

  return (
    <Link
      href="/beranda"
      aria-label="Yellow Fiber — kembali ke beranda"
      className="inline-flex w-fit items-center rounded-lg focus-visible:outline-offset-6"
    >
      {image}
    </Link>
  );
}
