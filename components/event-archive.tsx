import { fa } from "@/lib/events";
import files from "@/lib/archive-media.json";
import { Participants } from "./interactive";

const partners: Record<number, [string, string, string?][]> = {
  2: [
    ["توسعه صنایع ارتباطی جهان", "پلاتینیوم"],
    ["رایپ ان‌سی‌سی", "پلاتینیوم", "https://www.ripe.net/"],
    ["وب‌چین", "حامی معنوی", "http://www.webcheen.com/"],
  ],
  4: [
    ["فناوران شبکه سینداد", "پلاتینیوم", "https://sindad.com/"],
    ["هم‌روش", "پلاتینیوم", "https://hamravesh.com/"],
    ["رایپ ان‌سی‌سی", "پلاتینیوم", "https://www.ripe.net/"],
    ["مینی‌روتر", "طلایی", "https://minirouter.ir/"],
    ["پرشین تک", "نقره‌ای", "https://ptco.net/"],
    ["افرانت", "نقره‌ای", "https://afranet.ir/"],
  ],
  5: [
    ["هم‌روش", "پلاتینیوم", "https://hamravesh.com/"],
    ["آروان کلاد", "پلاتینیوم", "https://arvancloud.ir/"],
    ["ابر دراک", "پلاتینیوم", "https://derak.cloud/"],
    ["مبین‌هاست", "طلایی", "https://www.mobinhost.com/"],
    ["میهن وب‌هاست", "نقره‌ای", "https://mihanwebhost.com/"],
    ["رسپینا", "ارتباطات", "https://respina.net/?lang=en"],
    ["لایوکده", "ارتباطات", "https://livekadeh.com/"],
  ],
  6: [
    ["مخابرات ایران", "پلاتینیوم", "https://www.tci.ir/"],
    ["راژمان", "پلاتینیوم"],
    ["لیموهاست", "پلاتینیوم", "https://limoo.host/"],
  ],
  7: [
    ["ابر آسیاتک", "میزبان"],
    ["نت‌افراز", "پلاتینیوم"],
  ],
};

export function EventArchive({ id, rows }: { id: number; rows: string[][] }) {
  const assets: string[] = files[String(id) as keyof typeof files];
  const photos = id === 1 ? assets : id === 5 ? [assets[0], ...assets.slice(9)] : [];
  const logos = assets.slice(id === 4 ? 0 : id === 5 ? 2 : 1);
  return (
    <>
      {id === 2 && (
        <section className="eventArchive">
          <h2>محورهای فراخوان ارائه</h2>
          <p>
            پیاده‌سازی IPv6، پالایش محتوای وب و سایر پروتکل‌ها، مقابله با هرزنامه، عملیات و امنیت شبکهٔ
            ارائه‌دهندگان اینترنت، همتاسازی و مراکز تبادل ترافیک، مراکز داده و خدمات آن‌ها، DNS و مدیریت
            نشانی‌های اینترنتی.
          </p>
          <a className="inline" href={assets[0]}>
            تصویر محل برگزاری در مرکز همایش‌های رایزن
          </a>
        </section>
      )}
      {id === 4 && (
        <a className="inline" href="https://livekadeh.com/official/irnog">
          صفحهٔ پخش همایش در لایوکده
        </a>
      )}
      {(id === 5 || id === 6) && (
        <section className="eventArchive" id="workshops">
          <h2>کارگاه‌های همایش</h2>
          <p>
            {id === 5
              ? "مبانی IPv6 و امنیت مسیریابی BGP"
              : "مبانی IPv6، ابزارهای اندازه‌گیری رایپ و امنیت سامانهٔ نام دامنه (DNSSEC)"}
          </p>
          <p>ثبت‌نام کارگاه‌ها پایان یافته است.</p>
        </section>
      )}
      {partners[id] && (
        <section className="eventArchive">
          <h2>میزبان و حامیان</h2>
          <ul className="partnerList">
            {partners[id].map(([name, tier, link], i) => (
              <li key={name}>
                {logos[i] && <img loading="lazy" src={logos[i]} alt="" width="104" height="62" />}
                <span>
                  {link ? (
                    <a className="inline" href={link}>
                      {name}
                    </a>
                  ) : (
                    name
                  )}
                  <small>{tier}</small>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {photos.length > 0 && (
        <section className="eventArchive" id="photos">
          <h2>گالری عکس</h2>
          <div className="historicGrid">
            {photos.map((src, i) => (
              <a key={src} href={src}>
                <img
                  loading="lazy"
                  width="300"
                  height="200"
                  alt={`عکس ${fa(i + 1)} از ایرناگ ${fa(id)}`}
                  src={id === 1 ? files.thumbnails[i] : src}
                />
              </a>
            ))}
          </div>
        </section>
      )}
      {rows.length > 0 && <Participants rows={rows} />}
    </>
  );
}
