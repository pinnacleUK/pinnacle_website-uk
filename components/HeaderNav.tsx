"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type MouseEvent, useEffect, useId, useState } from "react";
import { NAV_LINKS, whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/ui/icons";

const HEADER_WHATSAPP_MESSAGE = "Hi Pinnacle, I found you on your website and I'd like some advice.";

/**
 * "/#section" links on the page that holds the section: scroll there ourselves.
 * Next's router doesn't reliably scroll to a hash on the same page (and not at
 * all once the mobile menu has closed), so the link would appear to do nothing.
 */
function scrollToSameHash(e: MouseEvent<HTMLAnchorElement>, pathname: string, href: string) {
  const [path, hash] = href.split("#");
  if (!hash || (path || "/") !== pathname) return false;
  const target = document.getElementById(hash);
  if (!target) return false;
  e.preventDefault();
  window.history.pushState(null, "", `#${hash}`);
  // Wait a frame so the mobile menu has closed before measuring.
  requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  return true;
}

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false; // in-page anchors are never "current"
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function HeaderNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const wa = whatsappLink(HEADER_WHATSAPP_MESSAGE);

  return (
    <>
      {/* Desktop */}
      <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
        {NAV_LINKS.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              onClick={(e) => scrollToSameHash(e, pathname, link.href)}
              className={`py-2 text-[15px] font-medium transition-colors hover:text-label ${
                active ? "text-ink underline decoration-accent decoration-4 underline-offset-8" : "text-body"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="hidden lg:block">
        <ButtonLink href={wa} variant="accent">
          <WhatsAppIcon size={18} />
          WhatsApp us
        </ButtonLink>
      </div>

      {/* Mobile */}
      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink lg:hidden"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
      </button>

      <div
        id={menuId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white shadow-lg lg:hidden"
      >
        <nav aria-label="Main" className="mx-auto flex max-w-[1240px] flex-col gap-1 px-4 py-4 sm:px-6">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={(e) => {
                  setOpen(false);
                  scrollToSameHash(e, pathname, link.href);
                }}
                className={`flex min-h-12 items-center rounded-xl px-3 text-lg font-medium hover:bg-paper ${
                  active ? "bg-paper text-ink" : "text-body"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <ButtonLink href={wa} variant="accent" size="lg" className="mt-3" onClick={() => setOpen(false)}>
            <WhatsAppIcon size={18} />
            WhatsApp us
          </ButtonLink>
        </nav>
      </div>
    </>
  );
}
