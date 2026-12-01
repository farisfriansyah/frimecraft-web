import Image from "next/image";

type PortfolioImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className: string;
};

function isLocalPortfolioUpload(src: string) {
  return src.startsWith("/api/public/portfolio-images?filename=");
}

export function PortfolioImage({ src, alt, width, height, sizes, className }: PortfolioImageProps) {
  if (isLocalPortfolioUpload(src)) {
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        quality={75}
        loading="lazy"
        decoding="async"
        className={className}
      />
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" sizes={sizes} className={className} />;
}
