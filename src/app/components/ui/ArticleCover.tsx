import SafeImg from "./SafeImg";

type Props = {
  src?: string | null;
  alt: string;
  className?: string;
};

export default function ArticleCover({ src, alt, className = "" }: Props) {
  // Keep the face in the original vertical portrait inside wide article banners.
  if (!src || !src.endsWith("/6fU4bzyyyM04UYBfxo3ESg46lBFZ6ONc2OdM7iy9.jpg")) {
    return <SafeImg src={src} alt={alt} className={`w-full h-full object-cover ${className}`} />;
  }

  return (
    <div className="h-full overflow-hidden bg-[radial-gradient(ellipse_at_center,#a62732,#38090e_68%,#130608)]">
      <img
        src={src}
        alt={alt}
        className="mx-auto h-full w-auto scale-150 [mask-image:linear-gradient(to_right,transparent,black_22%,black_78%,transparent)]"
      />
    </div>
  );
}
