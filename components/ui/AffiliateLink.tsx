"use client";

import { ReactNode } from "react";
import { pushEvent } from "@/lib/analytics";

type AffiliateLinkProps = {
  href: string;
  provider: string;
  placement: string;
  children: ReactNode;
  className?: string;
};

export default function AffiliateLink({
  href,
  provider,
  placement,
  children,
  className,
}: AffiliateLinkProps) {
  const handleClick = () => {
    // Stuurt de klik-data naar de DataLayer voor GTM/GA4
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
      rel="sponsored noopener noreferrer"
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
