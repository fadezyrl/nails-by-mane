import Image from "next/image";

type PhotoSlotProps = {
  src: string;
  alt: string;
  className?: string;
  reveal?: boolean;
  preload?: boolean;
  sizes: string;
};

export function PhotoSlot({
  src,
  alt,
  className,
  reveal = false,
  preload = false,
  sizes,
}: PhotoSlotProps) {
  const classes = ["ph", reveal ? "rv" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
      />
    </div>
  );
}
