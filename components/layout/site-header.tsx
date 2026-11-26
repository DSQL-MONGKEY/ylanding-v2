"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, mainNav, utilityLinks } from "@/lib/constants";
import { cn } from "@/lib/format";
import { Logo } from "@/components/ui/logo";
import { Icon } from "@/components/ui/icon";
import { ButtonLink } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const update = () => {
      const header = document.querySelector("header");
      const hero = document.querySelector("[data-site-hero]");
      const headerHeight = header?.getBoundingClientRect().height ?? 72;
      const heroBottom = hero?.getBoundingClientRect().bottom;
      const overHero = typeof heroBottom === "number" && heroBottom > headerHeight + 1;

      setSolid(!overHero && window.scrollY > 24);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (menuOpen && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }

    if (!menuOpen && dialog.open) {
      dialog.close();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-[background-color,border-color,box-shadow] duration-300",
          solid
            ? "header-glass border-b border-brand-mist shadow-[0_18px_45px_-38px_rgba(15,39,64,0.35)]"
            : "border-0 bg-transparent"
        )}
      >
        <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-5">
          <Logo className="h-6 w-auto sm:h-8" eager preload />

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 xl:flex">
            {mainNav.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              if (!item.children) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2.5 text-[0.84rem] font-medium transition-colors focus-visible:outline-brand-navy",
                      active ? "text-brand-navy font-semibold" : "text-brand-slate hover:text-brand-navy"
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-brand-yellow" />
                    ) : null}
                  </Link>
                );
              }

              return (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex items-center gap-1 rounded-full px-3.5 py-2.5 text-[0.84rem] font-medium transition-colors focus-visible:outline-brand-navy",
                      active ? "text-brand-navy font-semibold" : "text-brand-slate hover:text-brand-navy"
                    )}
                  >
                    {item.label}
                    <Icon name="chevron-down" className="size-3.5 opacity-60 transition-transform group-hover:rotate-180" />
                    {active ? (
                      <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-brand-yellow" />
                    ) : null}
                  </Link>
                  <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="min-w-60 rounded-2xl border border-brand-mist bg-white p-2 shadow-[0_24px_60px_-32px_rgba(15,39,64,0.4)]">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex min-h-11 items-center justify-between rounded-xl px-3 text-sm font-medium text-brand-slate transition-colors hover:bg-brand-yellow/15 hover:text-brand-navy"
                        >
                          {child.label}
                          <Icon name="arrow-up-right" className="size-3.5 text-brand-slate/60" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="ml-2 flex items-center gap-4 border-l border-brand-mist pl-4">
              {utilityLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-sm text-[0.78rem] font-medium text-brand-slate transition-colors hover:text-brand-navy focus-visible:outline-brand-navy"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ButtonLink href="/beranda#cek-lokasi" size="sm" variant="primary">
                Cek lokasi
              </ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="glass-control-light inline-flex size-11 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-brand-cloud focus-visible:outline-brand-navy xl:hidden"
            >
              <Icon name="menu" className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        onClose={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMenuOpen(false);
        }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[27rem] overscroll-contain border-l border-brand-mist bg-white p-0 text-brand-navy shadow-2xl backdrop:bg-brand-deep/40 backdrop:backdrop-blur-md"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-[var(--header-height)] items-center justify-between border-b border-brand-mist px-5">
            <span onClick={() => setMenuOpen(false)}>
              {menuOpen ? (
                <Logo className="h-6 w-auto" />
              ) : (
                <span aria-hidden="true" className="block h-6 w-[8rem]" />
              )}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Tutup menu"
              autoFocus
              className="glass-control-light inline-flex size-11 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-brand-cloud focus-visible:outline-brand-navy"
            >
              <Icon name="close" className="size-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5">
            <nav aria-label="Navigasi seluler" className="space-y-1">
              {mainNav.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-11 items-center justify-between rounded-xl px-3 text-[1.05rem] font-medium text-brand-slate transition-colors hover:bg-brand-yellow/15 hover:text-brand-navy"
                  >
                    {item.label}
                    <Icon name="arrow-up-right" className="size-4 text-brand-slate/60" />
                  </Link>
                  {item.children ? (
                    <div className="ml-3 border-l border-brand-mist pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMenuOpen(false)}
                          className="flex min-h-10 items-center rounded-lg px-3 text-sm text-brand-slate transition-colors hover:bg-brand-yellow/15 hover:text-brand-navy"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </nav>
          </div>

          <div className="border-t border-brand-mist p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <div className="mb-3 flex items-center justify-center gap-5 text-xs font-medium text-brand-slate">
              {utilityLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="transition-colors hover:text-brand-navy"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <ButtonLink
              href="/beranda#cek-lokasi"
              size="md"
              className="w-full"
              onClick={() => setMenuOpen(false)}
            >
              Cek ketersediaan alamat
            </ButtonLink>
            <a
              href={`tel:${company.phone.replace(/[^\d]/g, "")}`}
              className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-medium text-brand-slate transition-colors hover:text-brand-navy"
            >
              <Icon name="phone" className="size-4" />
              {company.phone}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
