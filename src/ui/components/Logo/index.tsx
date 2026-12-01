import Image from "next/image";

/**
 * 로고만 표시
 */
export const Logo = ({ src = "/logo-h.png" }: { src?: string }) => {
  return (
    <div className="relative aspect-[780/420] w-full">
      <Image
        src={src}
        alt="가계부"
        fill
        sizes="(max-width: 768px) 50vw, 240px"
        className="object-contain"
        priority
      />
    </div>
  );
};

/**
 * 로고와 설명을 함께 표시
 */
export const LogoWithDesc = () => {
  const src = "/logo-h-with-desc.png";

  return <Logo src={src} />;
};
