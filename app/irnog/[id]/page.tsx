import { rosterFor } from "@/lib/rosters";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, Play, FileText } from "lucide-react";
import { Page } from "@/components/common";
import { EventArchive } from "@/components/event-archive";
import assets from "@/lib/archive-media.json";
import { Gallery } from "@/components/interactive";
import { events, fa, recordings } from "@/lib/events";

type Props = { params: Promise<{ id: string }> };
export const generateStaticParams = () => events.map((e) => ({ id: String(e.id) }));
async function eventFor({ params }: Props) {
  const { id } = await params;
  return events.find((e) => String(e.id) === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const e = await eventFor(props);
  return { title: "ایرناگ " + fa(e.id) + " در " + e.city, description: e.summary };
}

export default async function EventPage(props: Props) {
  const e = await eventFor(props);
  const rows = rosterFor(e.id);
  return (
    <Page title={"ایرناگ " + fa(e.id) + " در " + e.city} parent={["همایش‌ها", "/irnog"]}>
      <section className="eventIntro">
        <div>
          <div className="eventFacts">
            <span>
              <CalendarDays />
              {e.date}
            </span>
            <span>برگزار شده</span>
          </div>
          <p>
            <MapPin size={18} /> {e.venue}{" "}
            {e.map && (
              <a href={e.map} className="inline">
                نمایش روی نقشه
              </a>
            )}
          </p>
          <p>{e.summary}</p>
          <div className="actions">
            <a className="button" href="#schedule">
              برنامهٔ روز همایش
            </a>
            {rows.length > 0 && (
              <a className="inline" href="#participants">
                فهرست شرکت‌کنندگان
              </a>
            )}
            {(e.id === 1 || e.id === 5) && (
              <a className="inline" href="#photos">
                گالری عکس
              </a>
            )}
            {e.id >= 5 && (
              <a
                className="inline"
                href={e.id === 5 ? assets["5"][1] : e.id === 6 ? assets["6"][0] : assets["7"][0]}
              >
                پوستر برنامه
              </a>
            )}
            {e.resources?.map(([label, url]) => (
              <a className="inline" href={url} key={url}>
                {label}
              </a>
            ))}
          </div>
        </div>
        {e.id === 7 ? (
          <Gallery />
        ) : e.id === 5 || e.id === 1 ? (
          <img
            className="historic"
            alt={"شرکت‌کنندگان ایرناگ " + fa(e.id)}
            src={e.id === 5 ? "/events/fifth.jpg" : "/events/tehran.jpg"}
          />
        ) : null}
      </section>
      {e.id === 7 && (
        <section className="callout" id="workshops">
          <h2>کارگاه‌های ۱۷ اردیبهشت</h2>
          <p>
            یک روز پیش از همایش، دو کارگاه حضوری در هتل آسمان برگزار شد. طبقهٔ سوم میزبان کارگاه مبانی
            IPv6 و طبقهٔ چهارم میزبان کارگاه امنیت پیشرفتهٔ شبکه بود.
          </p>
          <p>ظرفیت هر دو کارگاه تکمیل شد. برای مبانی IPv6 فهرست رزرو نیز در نظر گرفته شده بود.</p>
          <a className="inline" href="https://t.me/irnog/352">
            اطلاعیهٔ کارگاه‌ها
          </a>
        </section>
      )}
      <section id="schedule">
        <h2>برنامهٔ روز همایش</h2>
        <p>ساعت شروع هر بخش به وقت ایران است.</p>
        <ol className="schedule">
          {e.agenda.map(([time, title, speaker], i) => (
            <li key={title + i}>
              <time dateTime={time} dir="ltr">
                {fa(time)}
              </time>
              <div>
                <strong>{title}</strong>
                {speaker && <small>{speaker}</small>}
              </div>
              {!!recordings(e.id, i).length && (
                <div className="resources">
                  {recordings(e.id, i).map((url) => (
                    <a
                      key={url}
                      href={url}
                      aria-label={(url.includes("aparat.com") ? "فیلم " : "فایل ") + title}
                    >
                      {url.includes("aparat.com") ? (
                        <>
                          <Play size={15} />
                          فیلم
                        </>
                      ) : (
                        <>
                          <FileText size={15} />
                          فایل ارائه
                        </>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>
      <EventArchive id={e.id} rows={rows} />
      {e.id === 7 && (
        <p className="source">
          عکس‌ها از ابر آسیاتک ·{" "}
          <a className="inline" href="https://evand.com/events/irnog7">
            صفحهٔ رویداد در ایوند
          </a>
        </p>
      )}
      <nav className="adjacent" aria-label="همایش‌های دیگر">
        {e.id > 1 && (
          <a href={"/irnog/" + (e.id - 1)}>
            <ArrowRight />
            ایرناگ {fa(e.id - 1)}
          </a>
        )}
        {e.id < events.length && (
          <a href={"/irnog/" + (e.id + 1)}>
            ایرناگ {fa(e.id + 1)}
            <ArrowLeft />
          </a>
        )}
      </nav>
    </Page>
  );
}
