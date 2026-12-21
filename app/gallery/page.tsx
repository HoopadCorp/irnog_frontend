import { Page } from "@/components/common";
import { Albums } from "./albums";
import archive from "@/lib/archive-media.json";
import extras from "@/lib/gallery.json";
import { events, fa, galleryUrl, reportUrl } from "@/lib/events";

export const metadata = { title: "گالری عکس ایرناگ" };
const credits = [
  ["ابر آسیاتک", galleryUrl],
  ["رایپ لبز", reportUrl],
  ["رایپ لبز", "https://labs.ripe.net/author/milad_afshari_1/the-irnog4-meeting/"],
  ["رایپ لبز", "https://labs.ripe.net/author/milad_afshari_1/the-first-iranian-nog-irnog1/"],
  ["پیوست", "https://peivast.com/p/121890"],
  ["پیوست", "https://peivast.com/p/124312"],
];
const local = [
  ...archive["1"].map((src, i) => ({
    event: 1,
    src,
    preview: archive.thumbnails[i],
    caption: "نخستین همایش ایرناگ در سالن پیام",
    source: -1,
  })),
  ...[archive["5"][0], ...archive["5"].slice(9)].map((src) => ({
    event: 5,
    src,
    preview: src,
    caption: "پنجمین همایش ایرناگ در تهران",
    source: -1,
  })),
  {
    event: 2,
    src: archive["2"][0],
    preview: archive["2"][0],
    caption: "مرکز همایش‌های رایزن، محل برگزاری ایرناگ دوم",
    source: -1,
  },
];
const albums = [
  ...events.map((e) => ({ id: e.id, title: "ایرناگ " + fa(e.id) + " · " + e.city, date: e.date })),
  { id: 0, title: "تاریخچهٔ ایرناگ", date: "از نشست‌های نخستین تا شکل‌گیری گروه" },
]
  .map((album) => ({
    ...album,
    photos: [...local, ...extras]
      .filter((item) => item.event === album.id)
      .map((item) => ({ ...item, credit: credits[item.source] ?? null })),
  }))
  .filter((a) => a.photos.length || a.id === 6);

export default function PhotosPage() {
  return (
    <Page
      title="گالری عکس"
      summary="از نخستین گردهمایی تهران تا کارگاه‌های اصفهان. برای دیدن عکس در اندازهٔ کامل، روی آن بزنید."
    >
      <Albums albums={albums} />
    </Page>
  );
}
