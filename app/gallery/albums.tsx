"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react";
import { fa } from "@/lib/events";

type Album = {
  id: number;
  title: string;
  date: string;
  photos: { src: string; preview?: string; caption: string; credit: string[] | null }[];
};
export function Albums({ albums }: { albums: Album[] }) {
  const [selected, select] = useState<number | null>(null);
  const [view, setView] = useState<{ album: Album; index: number } | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const photo = view?.album.photos[view.index];
  const move = (step: number) =>
    setView(
      (v) => v && { ...v, index: (v.index + step + v.album.photos.length) % v.album.photos.length },
    );
  const total = albums.reduce((n, a) => n + a.photos.length, 0);
  return (
    <>
      <div className="albumTabs" role="group" aria-label="انتخاب دوره">
        <button aria-pressed={selected === null} onClick={() => select(null)}>
          همهٔ عکس‌ها · {fa(total)}
        </button>
        {albums.map((a) => (
          <button key={a.id} aria-pressed={selected === a.id} onClick={() => select(a.id)}>
            {a.title.split(" · ")[0]}
          </button>
        ))}
      </div>
      {albums
        .filter((a) => selected === null || a.id === selected)
        .map((a) => (
          <section className="album" key={a.id} aria-labelledby={"album-" + a.id}>
            <div className="albumHeading">
              <div>
                <h2 id={"album-" + a.id}>{a.title}</h2>
                <span>
                  {a.date}
                  {a.photos.length > 0 && " · " + fa(a.photos.length) + " عکس"}
                </span>
              </div>
              {a.id > 0 && (
                <a className="inline" href={"/irnog/" + a.id}>
                  صفحهٔ همایش <ArrowLeft size={16} />
                </a>
              )}
            </div>
            {a.id === 6 ? (
              <a className="albumExternal" href="https://t.me/irnog/267">
                دریافت آلبوم شیراز از کانال ایرناگ در تلگرام <ExternalLink size={18} />
              </a>
            ) : (
              <div className="photoWall">
                {a.photos.map((p, i) => (
                  <a
                    key={p.src}
                    href={p.src}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !modal.current?.showModal)
                        return;
                      e.preventDefault();
                      setView({ album: a, index: i });
                      modal.current.showModal();
                    }}
                  >
                    <img
                      src={p.preview || p.src}
                      width={300}
                      height={200}
                      loading="lazy"
                      decoding="async"
                      alt={p.caption + "، عکس " + fa(i + 1)}
                    />
                  </a>
                ))}
              </div>
            )}
          </section>
        ))}
      <dialog
        className="photoViewer"
        ref={modal}
        aria-label="نمایش عکس"
        onClose={() => setView(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(1);
          if (e.key === "ArrowRight") move(-1);
        }}
      >
        <button className="photoClose" aria-label="بستن عکس" onClick={() => modal.current?.close()}>
          <X />
        </button>
        {view && photo && (
          <>
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.caption}
              onTouchStart={(e) => {
                touch.current = e.touches.length === 1 ? e.touches[0].clientX : null;
              }}
              onTouchEnd={(e) => {
                if (touch.current === null) return;
                const d = e.changedTouches[0].clientX - touch.current;
                touch.current = null;
                if (Math.abs(d) > 55) move(Math.sign(d));
              }}
            />
            <div className="photoBar">
              <div aria-live="polite">
                <strong>{photo.caption}</strong>
                <small>
                  {view.album.title} · {fa(view.index + 1)} از {fa(view.album.photos.length)} ·{" "}
                  {photo.credit ? <a href={photo.credit[1]}>{photo.credit[0]}</a> : "بایگانی ایرناگ"}
                </small>
              </div>
              {view.album.photos.length > 1 && (
                <div className="photoArrows">
                  <button aria-label="عکس قبلی" onClick={() => move(-1)}>
                    <ArrowRight />
                  </button>
                  <button aria-label="عکس بعدی" onClick={() => move(1)}>
                    <ArrowLeft />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
