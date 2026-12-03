"use client";

import { ReactNode } from "react";
import { pushEvent } from "@/lib/analytics";

type AffiliateButtonProps = {
  href: string;
  provider: string;
  placement: string;
  children: ReactNode;
  className?: string;
};

export default function AffiliateButton({
  href,
  provider,
  placement,
  children,
  className = "affiliate-button",
}: AffiliateButtonProps) {
  const handleClick = () => {
    // Stuur de klik naar de DataLayer
    pushEvent("affiliate_click", {
      provider: provider,
      placement: placement,
      link_url: href,
    });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener sponsored"
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
