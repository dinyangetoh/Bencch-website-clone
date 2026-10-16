import Image from "next/image";

export function Picture({
  file,
  alt = "",
  className = "",
  eager = false,
}: {
  file: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={`/assets/${file}`}
      alt={alt}
      width={1000}
      height={1000}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
