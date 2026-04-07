"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { navBadgeMap } from "@/lib/brand-assets";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/shop", label: "商品" },
  { href: "/projects", label: "公益" },
  { href: "/cart", label: "购物车" },
  { href: "/profile", label: "我的" },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-white/82 backdrop-blur">
        <div className="mx-auto flex max-w-[430px] items-center justify-between px-4 py-3">
          <Link href="/" className="flex flex-col">
            <span className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Green Climate Store
            </span>
            <span className="text-sm font-bold text-foreground">
              绿色低碳公益电商
            </span>
          </Link>

          <div className="rounded-full border border-border/80 bg-white/88 px-3 py-1.5 text-[11px] font-medium text-foreground/68 shadow-[0_8px_18px_rgba(76,96,81,0.05)]">
            公益行动小程序
          </div>
        </div>
      </header>

      <div className="pb-28">{children}</div>

      <nav className="fixed inset-x-0 bottom-3 z-40 px-3">
        <div className="mx-auto max-w-[430px] rounded-[1.7rem] border border-border/80 bg-white/94 p-2 shadow-[0_18px_44px_rgba(76,96,81,0.14)] backdrop-blur">
          <div className="grid grid-cols-5 gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 rounded-[1.1rem] px-1.5 py-2 text-[11px] font-medium transition",
                    active
                      ? "bg-secondary text-primary"
                      : "text-foreground/62 hover:bg-secondary/60",
                  )}
                >
                  <Image
                    src={navBadgeMap[item.label]}
                    alt=""
                    width={22}
                    height={22}
                    className="size-[22px] rounded-full"
                    aria-hidden
                  />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
