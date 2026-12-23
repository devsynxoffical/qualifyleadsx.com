import { ArrowUpRight, Mail, Users } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FooterMenus } from "@/components/layout/FooterMenus";
import { PreferredSourceButton } from "@/components/ui/PreferredSourceButton";
import { legalLinks } from "@/lib/menu";
import { UFSquareMarquee } from "@/components/sections/UFSquareMarquee";

/**
 * Footer (20 Nov 2026, owner request: very neat, everything in dropdowns).
 * Brand row, one row of hover / tap menus (FooterMenus), bottom bar.
 */
// 7 Dec 2026: official brand profiles. Icons are the platforms' own marks; the Facebook
// community (group) uses a people icon so it is not confused with the Facebook page.
const socialLinks: { label: string; href: string; hover: string; path?: string }[] = [
  { label: "Facebook", href: "https://www.facebook.com/qualifiedleadsx", hover: "hover:border-[#1877F2]/50 hover:bg-[#1877F2]/10 hover:text-[#1877F2]", path: "M24 12.073C24 5.406 18.627 0 12 0S0 5.406 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/qualifiedleadsx", hover: "hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10 hover:text-[#0A66C2]", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { label: "Instagram", href: "https://www.instagram.com/qualifiedleadsx/", hover: "hover:border-[#E1306C]/50 hover:bg-[#E1306C]/10 hover:text-[#E1306C]", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" },
  { label: "YouTube", href: "https://www.youtube.com/@QualifiedLeadsX", hover: "hover:border-[#FF0000]/50 hover:bg-[#FF0000]/10 hover:text-[#FF0000]", path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
  { label: "Facebook community", href: "https://www.facebook.com/groups/qualifiedleadsx", hover: "hover:border-[#1877F2]/50 hover:bg-[#1877F2]/10 hover:text-[#1877F2]" },
];

export function Footer() {
  return (
    <>
    {/* Client call recordings ribbon, shown above the footer on every page (23 Dec 2026, owner request). */}
    <UFSquareMarquee />
    <footer className="relative border-t border-line bg-ink" id="footer">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/30 to-transparent" />
      <div className="container-x">
        {/* Brand row */}
        <div className="flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/" className="group inline-flex w-fit items-center" aria-label="QualifiedLeadsX home">
              <span className="flex items-center rounded-full bg-white px-3 py-1.5 shadow-[0_0_0_1px_rgba(255,255,255,0.08)] transition-colors duration-300 group-hover:bg-white/90 sm:px-3.5 sm:py-2">
                <Image src="/images/qualified-leadsx.webp" alt="QualifiedLeadsX" width={1000} height={444} className="h-4 w-auto sm:h-5" />
              </span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-mist">
              Done-for-you lead generation and appointment setting for coaches, consultants, advisors and insurance agents.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={site.bookCallUrl} className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-ink transition-all duration-300 hover:shadow-[0_0_40px_-8px_var(--color-lime)]">
              Book Free Strategy Call
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ink text-mist transition-all duration-300 ${s.hover}`}
                >
                  {s.path ? (
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                      <path d={s.path} />
                    </svg>
                  ) : (
                    <Users className="h-4 w-4" aria-hidden="true" />
                  )}
                </a>
              ))}
            </div>

            <WhatsAppLink
              placement="footer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-5 py-2.5 text-sm font-bold text-lime transition-all duration-300 hover:border-lime/60 hover:bg-lime/20 hover:shadow-[0_0_30px_-5px_rgba(201,242,107,0.3)]"
            >
              <svg viewBox="0 0 32 32" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M16.004 3C8.74 3 2.91 8.83 2.91 16.09c0 2.31.6 4.57 1.76 6.56L2.68 29.1l6.62-1.93a13.07 13.07 0 0 0 6.7 1.78c7.27 0 13.09-5.83 13.09-13.1C29.1 8.83 23.27 3 16.004 3Zm0 23.86c-2.06 0-4.08-.55-5.85-1.6l-.42-.25-4.03 1.17 1.13-3.93-.27-.43a10.86 10.86 0 0 1-1.67-5.83c0-6.02 4.9-10.92 10.92-10.92 5.91 0 10.92 4.9 10.92 10.93 0 6.02-5.01 10.86-11.73 10.86Zm6.36-8.17c-.35-.17-2.05-1.01-2.37-1.13-.32-.11-.55-.17-.78.17-.23.35-.9 1.13-1.1 1.36-.2.23-.4.26-.75.09-.35-.17-1.47-.54-2.8-1.73-1.04-.93-1.74-2.07-1.94-2.42-.2-.35-.02-.54.15-.71.15-.16.35-.4.52-.61.17-.2.23-.35.35-.58.11-.23.06-.44-.03-.61-.09-.17-.78-1.89-1.07-2.58-.28-.67-.57-.58-.78-.59h-.67c-.23 0-.6.09-.92.44-.32.35-1.2 1.17-1.2 2.85 0 1.68 1.23 3.31 1.4 3.54.17.23 2.41 3.69 5.85 5.17.82.35 1.46.56 1.96.72.82.26 1.57.22 2.16.13.66-.1 2.05-.84 2.34-1.65.29-.81.29-1.5.2-1.65-.09-.14-.32-.23-.67-.4Z" />
              </svg>
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>

        {/* Google Preferred Sources */}
        <div className="flex flex-col items-start gap-3 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-mist">Read our guides on Google? Add us as a preferred source to see more of them in Top Stories.</p>
          <PreferredSourceButton />
        </div>

        {/* All links, in hover / tap menus */}
        <nav aria-label="Footer" className="border-t border-line py-2 lg:py-6">
          <FooterMenus />
        </nav>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-line py-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-fog">© 2026 Ecom Expertz LLC®. All rights reserved.</p>
            <p className="mt-1 text-mist">1309 Coffeen Avenue STE 1200, Sheridan, Wyoming 82801</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 text-mist transition-colors hover:text-lime">
              <Mail className="h-3.5 w-3.5" />
              {site.email}
            </a>
            {legalLinks.map((l) =>
              l.href.endsWith(".xml") ? (
                <a key={l.href} href={l.href} className="text-mist transition-colors hover:text-lime">{l.label}</a>
              ) : (
                <Link key={l.href} href={l.href} className="text-mist transition-colors hover:text-lime">{l.label}</Link>
              )
            )}
          </div>
        </div>
        <p className="pb-8 text-center font-mono text-[10px] uppercase tracking-widest text-dim/70 sm:text-left">Results vary. Not a guarantee of income.</p>
      </div>
    </footer>
    </>
  );
}
