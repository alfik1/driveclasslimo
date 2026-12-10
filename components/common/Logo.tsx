import Image from "next/image";
import Link from "next/link";
import { LOGO, SITE } from "@/constants/site";

export default function Logo({ href, priority = false }: { href: string; priority?: boolean }) {
  return (
    <Link href={href} className="logo" aria-label={SITE.name}>
      <Image
        src={LOGO.src}
        alt={LOGO.alt}
        width={LOGO.width}
        height={LOGO.height}
        loading={priority ? "eager" : "lazy"}
        className="logo-image"
      />
    </Link>
  );
}
