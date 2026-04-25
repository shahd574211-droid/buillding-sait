"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cn } from "@/lib/utils";

type NavigationItem = {
  href: string;
  label: string;
};

export function NavigationMenu({ items }: { items: NavigationItem[] }) {
  const pathname = usePathname();

  return (
    <NavigationMenuPrimitive.Root>
      <NavigationMenuPrimitive.List className="flex flex-wrap items-center justify-end gap-1">
        {items.map((item) => {
          const isActive = pathname === "/" && item.href.startsWith("/#");

          return (
            <NavigationMenuPrimitive.Item key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "inline-flex px-3 py-2 text-xs tracking-[0.08em] text-white/85 transition-colors duration-300 hover:text-[var(--brand-gold)]",
                  isActive && "text-[var(--brand-gold)]",
                )}
              >
                {item.label}
              </Link>
            </NavigationMenuPrimitive.Item>
          );
        })}
      </NavigationMenuPrimitive.List>
    </NavigationMenuPrimitive.Root>
  );
}
