import Link from "next/link";
import Image from "next/image";

export function Logo({ light, scrolled }: { light?: boolean; scrolled?: boolean }) {
  return (
    <Link
      href="/"
      className="flex items-center shrink-0"
      aria-label="Jindel Bakers home"
    >
      <Image
        src="/Logo.png"
        alt="Jindel Bakers"
        width={240}
        height={240}
        priority
        className={`w-auto object-contain transition-all duration-500 ease-in-out will-change-transform ${scrolled ? "h-10 sm:h-11" : "h-20 sm:h-24"
          }`}
      />
    </Link>
  );
}