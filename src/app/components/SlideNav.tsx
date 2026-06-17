"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog Posts" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SlideNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovering, setHovering] = useState(false);

  // Edge-hover to open; auto-close when you leave the panel
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (e.clientX <= 12) {
        setOpen(true);
        return;
      }
      if (!hovering) setOpen(false);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [hovering]);

 useEffect(() => {
    const root = document.documentElement;
    if (open) {
      root.setAttribute("data-nav-open", "true");
    } else {
      root.setAttribute("data-nav-open", "false");
    }
    return () => {
      root.removeAttribute("data-nav-open");
    }
  }, [open]);
  // Close on ESC for convenience
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Thin toggle bar */}
      <button
        onClick={() => setOpen(v => !v)}
        aria-label="Toggle Navigation"
        className="fixed left-0 top-14 sm:top-16 z-30 h-16 w-2 bg-gray-300/70 hover:bg-gray-400/80"
      />

      {/* Backdrop that blurs the page */}
      <div
        className={[
          "fixed inset-0 z-[55] bg-black/25 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
        onClick={() => !hovering && setOpen(false)}
        aria-hidden="true"
      />

      {/* Slide panel */}
      <aside
        aria-label="Sidebar Navigation"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className={[
          "fixed left-0 top-0 z-[60] h-screen w-64",
          "border-r bg-white/90 backdrop-blur transition-transform duration-300 dark:bg-black/60",
          "pt-14 sm:pt-16 pb-6 overflow-y-auto overscroll-contain",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        role="dialog"
        aria-modal="true"
      >
        <div className="p-4 font-semibold text-gray-900 dark:text-gray-100">
          Navigate
        </div>
        <nav className="flex flex-col gap-1 px-4">
          {links.map(l => {
            const isActive =
              l.href === "/"
                ? pathname === "/"
                : pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "rounded px-3 py-2 text-sm",
                  isActive
                    ? "underline underline-offset-4 text-gray-900 dark:text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-neutral-900 dark:text-gray-300",
                ].join(" ")}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
