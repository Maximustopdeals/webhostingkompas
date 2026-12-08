"use client";

import type { ReactNode } from "react";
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
  function handleClick() {
    pushEvent("affiliate_click", {
      provider,
      placement,
      link_url: href,
    });
  }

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
