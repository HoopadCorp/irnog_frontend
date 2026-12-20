"use client";

import { useState, useRef, useEffect } from "react";
import { Controls } from "./appearance";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronDown, Menu, Search, UserRoundPlus, X } from "lucide-react";
import { fa } from "@/lib/events";
import { photos } from "@/lib/content";

const links = [
  ["خانه", "/"],
  ["همایش‌ها", "/irnog"],
  ["اخبار", "/news"],
  ["دربارهٔ ایرناگ", "/about"],
  ["تماس با ما", "/contact"],
];
const more = [
  ["معرفی گروه", "/about"],
  ["کمیتهٔ برنامه‌ریزی", "/committee"],
  ["شیوه‌نامه", "/rules"],
];
export function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const about = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function close(e: Event) {
      if (!nav.current?.contains(e.target as Node)) {
        setOpen(false);
        setExpanded(false);
      }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  return (
    <header
      ref={nav}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (expanded) {
          setExpanded(false);
          about.current?.focus();
        } else if (open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="wrap navbar">
        <a href="/" aria-label="خانهٔ ایرناگ">
          <span className="brand" role="img" aria-label="ایرناگ" />
        </a>
        <button
          className="toggle"
          ref={menu}
          aria-controls="links"
          aria-expanded={open}
          onClick={() => {
            setOpen(!open);
            setExpanded(false);
          }}
          aria-label={open ? "بستن فهرست" : "باز کردن فهرست"}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="links" aria-label="فهرست اصلی" className={open ? "open" : ""}>
          {links.map(([label, href]) =>
            href === "/about" ? (
              <div key={href} className="more">
                <button
                  ref={about}
                  aria-expanded={expanded}
                  aria-controls="about-links"
                  onClick={() => setExpanded(!expanded)}
                >
                  {label}
                  <ChevronDown size={16} />
                </button>
                <div id="about-links" hidden={!expanded}>
                  {more.map(([name, url]) => (
                    <a key={url} href={url} aria-current={path === url ? "page" : undefined}>
                      {name}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a
                key={href}
                href={href}
                aria-current={
                  path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined
                }
              >
                {label}
              </a>
            ),
          )}
        </nav>
        <Controls />
        <a className="join" aria-label="عضویت در ایرناگ" href="/membership">
          <UserRoundPlus size={18} />
          <span>عضویت در ایرناگ</span>
        </a>
      </div>
    </header>
  );
}

export function Gallery() {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const move = (step: number) => setIndex((i) => (i + photos.length + step) % photos.length);
  const [file, caption] = photos[index];
  return (
    <figure
      className="gallery"
      aria-label="تصاویر همایش اصفهان"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (start.current === null) return;
        const distance = e.changedTouches[0].clientX - start.current;
        if (Math.abs(distance) > 55) move(Math.sign(distance));
        start.current = null;
      }}
    >
      <img
        src={"/events/" + file + ".jpg"}
        alt={caption}
        width="1800"
        height="1013"
        fetchPriority="high"
      />
      <figcaption>
        <span aria-live="polite">{caption}</span>
        <div className="controls">
          <button aria-label="تصویر قبلی" onClick={() => move(-1)}>
            <ArrowRight size={18} />
          </button>
          <bdi>
            {fa(index + 1)} / {fa(photos.length)}
          </bdi>
          <button aria-label="تصویر بعدی" onClick={() => move(1)}>
            <ArrowLeft size={18} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

const normalize = (s: string) =>
  fa(s)
    .toLowerCase()
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک")
    .replace(/\s/g, "")
    .replaceAll("\u200c", "")
    .replaceAll("\u0654", "");
export function Filter({
  titles,
  children,
  label,
}: {
  titles: string[];
  children: React.ReactNode[];
  label: string;
}) {
  const [query, setQuery] = useState("");
  const visible = children.filter((_, i) => normalize(titles[i]).includes(normalize(query)));
  return (
    <>
      <div className="filter">
        <label>
          <Search size={19} />
          <input
            type="search"
            placeholder={label}
            aria-label={label}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <span role="status">{fa(visible.length)} نتیجه</span>
      </div>
      {visible.length ? (
        visible
      ) : (
        <p className="empty">
          موردی پیدا نشد. <button onClick={() => setQuery("")}>پاک کردن جست‌وجو</button>
        </p>
      )}
    </>
  );
}
