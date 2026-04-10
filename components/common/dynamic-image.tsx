import Image from "next/image";

import { cn } from "@/lib/utils";
import { getImage } from "@/lib/getImage";

export default async function DynamicImage({
  url,
  alt,
  className,
  width,
  height,
}: {
  url: string;
  alt?: string;
  className?: string;
  width: number;
  height: number;
}) {
  const { base64, img } = await getImage(url);

  return (
    <Image
      {...img}
      alt={alt || ""}
      className={cn(className)}
      width={width}
      height={height}
      placeholder="blur"
      blurDataURL={base64}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    />
  );
}
