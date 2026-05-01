"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const tabs = [
  {
    href: "/",
    label: "Home",
    Icon: function IconHome({ active }: { active: boolean }) {
      const c = active ? "#171717" : "#a3a3a3";
      return (
        <svg
          aria-hidden
          className="size-6 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M9 21v-5.67a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V21M4 10l7.5-7.08a2 2 0 0 1 2.7 0L20 10M19 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .88-1.65l8-7.42a3 3 0 0 1 4.24 0l8 7.42A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2Z"
            stroke={c}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.6}
          />
        </svg>
      );
    },
  },
  {
    href: "/search",
    label: "Search",
    Icon: function IconSearch({ active }: { active: boolean }) {
      const c = active ? "#171717" : "#a3a3a3";
      return (
        <svg
          aria-hidden
          className="size-6 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            cx="11"
            cy="11"
            r="6.75"
            stroke={c}
            strokeWidth={1.6}
          />
          <path
            d="m20 20-3.2-3.2"
            stroke={c}
            strokeLinecap="round"
            strokeWidth={1.6}
          />
        </svg>
      );
    },
  },
  {
    href: "/cafe",
    label: "Café",
    Icon: function IconCafe({ active }: { active: boolean }) {
      const c = active ? "#171717" : "#a3a3a3";
      return (
        <svg
          aria-hidden
          className="size-6 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M6 9v10a3 3 0 003 3h8a3 3 0 003-3V9H6Zm0 0V7a4 4 0 014-4 4 4 0 014 4v2"
            stroke={c}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
          />
          <path
            d="M20 17h2v-8h-2.5"
            stroke={c}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
          />
        </svg>
      );
    },
  },
  {
    href: "/profile",
    label: "Profile",
    Icon: function IconProfile({ active }: { active: boolean }) {
      const c = active ? "#171717" : "#a3a3a3";
      return (
        <svg
          aria-hidden
          className="size-6 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            cx="12"
            cy="9"
            r="4"
            stroke={c}
            strokeWidth={1.6}
          />
          <path
            d="M5 20a7 7 0 1 1 14 0"
            stroke={c}
            strokeLinecap="round"
            strokeWidth={1.6}
          />
        </svg>
      );
    },
  },
] as const;

function isActiveHref(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AmbiMobileChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";

  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center gap-8 bg-neutral-950 px-4 py-10">
      <div className="relative h-[874px] w-[402px] shrink-0 overflow-hidden rounded-[44px] border border-neutral-700 bg-neutral-900 shadow-xl shadow-black/40">
        <div className="absolute inset-0 overflow-y-auto pb-[84px] [scrollbar-width:thin]">
          {children}
        </div>
        <nav
          aria-label="Primary"
          className="pointer-events-auto absolute inset-x-0 bottom-0 z-10 flex h-[76px] border-t border-[#e8e8e8] bg-[#fffefe]/95 backdrop-blur-sm supports-[backdrop-filter]:bg-[#fffefe]/90"
        >
          {tabs.map(({ href, label, Icon }) => {
            const active = isActiveHref(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-1 flex-col items-center justify-center gap-0.5 pb-3 pt-1 text-[11px] font-medium leading-tight ${
                  active ? "text-neutral-900" : "text-neutral-400"
                }`}
              >
                <Icon active={active} />
                {label}
              </Link>
            );
          })}
        </nav>
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[8px] left-1/2 z-20 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-neutral-950/85"
        />
      </div>
    </div>
  );
}
