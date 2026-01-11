"use client";

import Link from "next/link";
import { Poppins } from "next/font/google";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const logoFont = Poppins({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-logo",
  display: "swap",
});

interface NavbarProps {
  className?: string;
}

const Navbar = ({ className }: NavbarProps) => {
  return (
    <nav
      className={cn(
        "sticky top-0 max-w-2xl mx-auto z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60",
        className
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center space-x-2 transition-all duration-300 hover:scale-105"
        >
          <span
            className={cn(
              logoFont.variable,
              "relative text-xl font-extrabold tracking-tight sm:text-2xl bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:from-blue-500 group-hover:via-purple-500 group-hover:to-pink-500 transition-all duration-300 drop-shadow-sm"
            )}
            style={{ fontFamily: "var(--font-logo), sans-serif" }}
          >
            TestNextV4
          </span>
        </Link>

        {/* Navigation Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="text-sm font-medium"
            asChild
          >
            <Link href="/sign-in">Sign In</Link>
          </Button>
          <Button
            variant="default"
            size="sm"
            className="text-sm font-medium"
            asChild
          >
            <Link href="/sign-up">Sign Up</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
