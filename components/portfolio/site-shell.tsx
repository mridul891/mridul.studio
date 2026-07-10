"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavLinks, profile, socialLinks } from "@/data/portfolio";
import { socialIconMap } from "@/components/portfolio/icons";

type SiteShellProps = {
  children: React.ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#070709] text-[#dcdcdc]">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
        <svg className="absolute w-0 h-0">
          <defs>
            <pattern
              id="grid-pattern"
              width="70"
              height="70"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke="rgba(255,255,255,0.045)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
        </svg>
        <svg className="absolute inset-0 h-full w-full opacity-80">
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <nav className="fixed left-0 right-0 top-0 z-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[#070709] [mask-image:linear-gradient(to_bottom,black_82%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
        />
        <div className="relative mx-auto flex h-16 w-full max-w-3xl items-center justify-between px-6 lg:px-0">
          <div className="flex items-center gap-5 md:gap-6">
            {mainNavLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm transition-colors after:absolute after:-bottom-px after:left-0 after:h-px after:w-0 after:bg-current after:transition-all md:hover:after:w-full ${
                    active
                      ? "text-[#f0f0f0]"
                      : "text-[#9c9ca5] hover:text-[#e0e0e0]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="relative z-10">{children}</main>

      <footer className="mt-16 border-t border-white/10 sm:mt-20">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-between gap-6 px-4 py-6 sm:flex-row sm:py-8">
          <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
            <p className="text-xs text-[#87878f] sm:text-sm">
              {year} {profile.name}
            </p>
            <div className="hidden h-4 w-px bg-white/10 md:block" />
            <div className="flex items-center gap-5 sm:gap-6">
              {mainNavLinks.map((link) => (
                <Link
                  key={`footer-${link.href}`}
                  href={link.href}
                  className="text-xs text-[#9c9ca5] transition-colors hover:text-[#e0e0e0] sm:text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-5">
            {socialLinks.slice(0, 4).map((social) => {
              const Icon = socialIconMap[social.icon];
              return (
                <Link
                  key={`footer-social-${social.label}`}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-[#9c9ca5] transition-colors hover:text-[#f0f0f0]"
                >
                  <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                </Link>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
