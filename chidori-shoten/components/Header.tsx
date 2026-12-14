"use client";

import { useEffect, useState } from "react";
import { BookOpen, Menu, Phone, X } from "lucide-react";
import { navItems, shop } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-white/95 shadow-md backdrop-blur" : "bg-white/90 lg:bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 lg:h-20">
        <a href="#top" className="flex items-center gap-2 text-brand-dark">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className={`text-xl font-bold tracking-widest lg:text-2xl ${scrolled ? "" : "lg:text-white"}`}>ちどり書店</span>
        </a>

        <nav aria-label="メインメニュー" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`text-[15px] font-medium transition-colors hover:text-brand ${scrolled ? "text-ink" : "text-white hover:text-white/80"}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`tel:${shop.tel.replace(/-/g, "")}`}
                className="flex items-center gap-2 rounded-full bg-brand px-5 py-2 font-bold text-white transition hover:bg-brand-dark"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {shop.tel}
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${shop.tel.replace(/-/g, "")}`}
            className="grid h-11 w-11 place-items-center rounded-full bg-brand text-white"
            aria-label={`電話をかける ${shop.tel}`}
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="grid h-11 w-11 place-items-center rounded-full text-brand-dark"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          >
            {open ? <X className="h-7 w-7" aria-hidden="true" /> : <Menu className="h-7 w-7" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="メインメニュー（スマホ）"
        className={`absolute inset-x-0 top-full h-[calc(100svh-4rem)] overflow-y-auto bg-white px-6 py-6 transition-all duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="divide-y divide-brand-light">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)} className="block py-4 text-lg font-medium text-ink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`tel:${shop.tel.replace(/-/g, "")}`}
          className="mt-6 flex items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-bold text-white"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          電話する {shop.tel}
        </a>
      </nav>
    </header>
  );
}
