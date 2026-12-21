import Image from "next/image";

type BrandLogoProps = {
  variant?: "nav" | "footer";
};

export function BrandLogo({ variant = "nav" }: BrandLogoProps) {
  const markSize = variant === "footer" ? 68 : 42;

  return (
    <span className={`brand brand-${variant}`}>
      <Image
        src="/assets/logo/symbol.png"
        alt=""
        width={markSize}
        height={markSize}
        className="brand-mark"
        unoptimized
      />
      <span className="brand-name">Nails By Mane</span>
    </span>
  );
}
