"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "Webhosting",
    href: "/webhosting/",
    children: [
      { name: "Wat is webhosting?", href: "/kennisbank/wat-is-webhosting/" },
      { name: "WordPress-hosting", href: "/wordpress-hosting/" },
      { name: "Hosting voor ondernemers", href: "/hosting-voor-ondernemers/" },
      { name: "Domeinnaam en e-mail", href: "/kennisbank/hoe-werkt-een-domeinnaam/" },
      { name: "Website verhuizen", href: "/kennisbank/overstappen-van-hostingprovider/" },
    ],
  },
  {
    name: "Vergelijken",
    href: "/hosting-vergelijken/",
    children: [
      { name: "Hosting vergelijken", href: "/hosting-vergelijken/" },
      { name: "Cloud86 review", href: "/cloud86-review/" },
      { name: "Cloud86 webhosting", href: "/cloud86-webhosting/" },
      { name: "Welke hosting past bij mij?", href: "/hosting-vergelijken/#keuzehulp" },
    ],
  },
  { name: "Kennisbank", href: "/kennisbank/" },
  { name: "Over ons", href: "/over-ons/" },
  { name: "Contact", href: "/contact/" },
];

export function Navbar() {
  const pathname = usePathname();
  return <NavbarContent key={pathname} pathname={pathname} />;
}

function NavbarContent({ pathname }: { pathname: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
        setMobileSection(null);
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container>
        <nav ref={navRef} aria-label="Hoofdnavigatie" className="relative flex min-h-[76px] items-center justify-between gap-4">
          <Logo />
          <div className="hidden items-center gap-0.5 lg:flex">
            {navigation.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href.replace(/\/$/, ""));
              if (!item.children) {
                return (
                  <Link key={item.name} href={item.href} aria-current={active ? "page" : undefined} className={cn("inline-flex min-h-11 items-center px-3 font-heading text-[0.82rem] font-semibold transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent xl:px-4", active ? "text-accent-strong" : "text-primary")}>
                    {item.name}
                  </Link>
                );
              }
              const open = openDropdown === item.name;
              return (
                <div key={item.name} className="relative" onMouseEnter={() => setOpenDropdown(item.name)} onMouseLeave={() => setOpenDropdown(null)}>
                  <div className="flex items-center">
                    <Link href={item.href} className={cn("inline-flex min-h-11 items-center pl-3 pr-1 font-heading text-[0.82rem] font-semibold hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-accent xl:pl-4", active ? "text-accent-strong" : "text-primary")}>
                      {item.name}
                    </Link>
                    <button type="button" aria-label={`${item.name} submenu ${open ? "sluiten" : "openen"}`} aria-expanded={open} onClick={() => setOpenDropdown(open ? null : item.name)} className="inline-flex size-11 cursor-pointer items-center justify-center text-primary hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-accent">
                      <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-200", open && "rotate-180")} />
                    </button>
                  </div>
                  <div className={cn("absolute left-0 top-full w-72 origin-top border border-line bg-white p-2 shadow-[0_16px_40px_rgba(20,43,69,0.10)] transition-all duration-200", open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 pointer-events-none opacity-0")}>
                    {item.children.map((child) => (
                      <Link key={child.name} href={child.href} className="flex min-h-11 items-center justify-between gap-3 px-3 py-2 text-sm text-ink hover:bg-blue-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-accent">
                        {child.name}<ArrowRight aria-hidden="true" className="size-3.5 text-accent" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <Link href="/hosting-vergelijken/#keuzehulp" className="hidden min-h-11 items-center gap-2 rounded-full bg-primary px-5 font-heading text-sm font-bold text-white transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent xl:inline-flex">
            Bekijk hostingadvies<ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <button type="button" className="inline-flex size-12 cursor-pointer items-center justify-center text-primary focus-visible:outline-2 focus-visible:outline-accent lg:hidden" aria-expanded={mobileOpen} aria-controls="mobiele-navigatie" aria-label={mobileOpen ? "Menu sluiten" : "Menu openen"} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </nav>
      </Container>
      <div id="mobiele-navigatie" className={cn("fixed inset-x-0 bottom-0 top-[77px] z-30 overflow-y-auto bg-white transition-all duration-200 lg:hidden", mobileOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 pointer-events-none opacity-0")}>
        <Container className="py-6 pb-12">
          <div className="border-t border-line">
            {navigation.map((item) => (
              <div key={item.name} className="border-b border-line">
                <div className="flex items-center justify-between">
                  <Link href={item.href} onClick={() => setMobileOpen(false)} className="flex min-h-14 flex-1 items-center font-heading text-lg font-semibold text-primary focus-visible:outline-2 focus-visible:outline-accent">{item.name}</Link>
                  {item.children ? (
                    <button type="button" className="inline-flex size-12 cursor-pointer items-center justify-center text-primary focus-visible:outline-2 focus-visible:outline-accent" aria-label={`${item.name} submenu`} aria-expanded={mobileSection === item.name} onClick={() => setMobileSection(mobileSection === item.name ? null : item.name)}>
                      <ChevronDown aria-hidden="true" className={cn("size-5 transition-transform", mobileSection === item.name && "rotate-180")} />
                    </button>
                  ) : null}
                </div>
                {item.children && mobileSection === item.name ? (
                  <div className="mb-4 ml-4 border-l border-line-strong pl-4">
                    {item.children.map((child) => <Link key={child.name} href={child.href} onClick={() => setMobileOpen(false)} className="flex min-h-12 items-center text-base text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-accent">{child.name}</Link>)}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <Link href="/hosting-vergelijken/#keuzehulp" onClick={() => setMobileOpen(false)} className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent-strong px-6 font-heading font-bold text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Bekijk hostingadvies<ArrowRight className="size-4" aria-hidden="true" /></Link>
        </Container>
      </div>
    </header>
  );
}
