"use client";

import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/utils";

type Props = {
  /** Where the button sits, reported with each click (e.g. "industry_hero"). */
  placement: string;
  label?: string;
  variant?: "solid" | "outline";
  size?: "md" | "lg";
  className?: string;
};

/** The standard in-page "Chat on WhatsApp" button. The opening message names the page it was clicked on. */
export function WhatsAppButton({ placement, label = "Chat on WhatsApp", variant = "outline", size = "md", className }: Props) {
  return (
    <WhatsAppLink
      placement={placement}
      aria-label={`${label} with QualifiedLeadsX`}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 active:scale-[0.98]",
        size === "lg" ? "px-8 py-4 text-[15px]" : "px-6 py-3 text-sm",
        variant === "solid"
          ? "bg-[#25D366] text-[#04130a] hover:bg-[#3fe07c] hover:shadow-[0_0_40px_-8px_rgba(37,211,102,0.7)]"
          : "border border-[#25D366]/50 bg-[#25D366]/[0.08] text-[#4ee88a] hover:border-[#25D366] hover:bg-[#25D366]/[0.16]",
        className
      )}
    >
      <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
      <span>{label}</span>
    </WhatsAppLink>
  );
}
