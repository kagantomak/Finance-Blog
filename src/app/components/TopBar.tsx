"use client";
import Link from "next/link";
import Image from "next/image";

export default function TopBar() {
  return (
    <header className="sticky top-0 left-0 right-0 z-[9999] isolate w-full bg-black border-b border-black">
      <div className="flex w-full items-center px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 ml-4"
          aria-label="Hidden Levers home"
        >
          <Image
            src="/icon.png"
            alt="Blog Logo"
            width={45}
            height={45}
            className="mt-1"
            priority
          />
          <span className="text-white font-semibold text-[1.25rem] tracking-tight">
            Hidden Levers
          </span>
        </Link>

        <div className="ml-auto" />
      </div>
    </header>
  );
}
