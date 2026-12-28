import Image from "next/image";

const HEIGHTS = {
  small: "h-9 sm:h-10",
  normal: "h-14 sm:h-16",
  large: "h-24 sm:h-28",
  xl: "h-40 sm:h-48",
};

// One logo in the moving strips of the Clients and Expertise sections
export default function LogoImage({ logo }) {
  return (
    <div className="flex shrink-0 items-center justify-center">
      <Image
        src={logo.image}
        alt={logo.title}
        width={320}
        height={180}
        className={`w-auto object-contain ${HEIGHTS[logo.size] ?? HEIGHTS.normal}`}
      />
    </div>
  );
}
