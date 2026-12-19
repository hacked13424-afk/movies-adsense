import Link from "next/link";
import type { Settings } from "@/lib/types";

export default function Logo({ settings, className = "" }: { settings: Settings; className?: string }) {
  return (
    <Link href="/" className={`flex shrink-0 items-center ${className}`} aria-label={settings.siteName}>
      {settings.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={settings.logo}
          alt={settings.siteName}
          style={{ height: settings.logoHeight, maxWidth: settings.logoMaxWidth, width: "auto", objectFit: "contain", objectPosition: "left center" }}
        />
      ) : (
        <span className="text-xl font-black tracking-wide accent-text">{settings.siteName}</span>
      )}
    </Link>
  );
}
