import Link from "next/link";
import { NavigationMenu } from "@/components/ui/navigation-menu";
import { navItems } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[var(--background)]/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <Link href="/" className="text-sm tracking-[0.08em] text-white">
          مجموعة ميريديان العقارية
        </Link>
        <NavigationMenu items={navItems} />
      </div>
    </header>
  );
}
