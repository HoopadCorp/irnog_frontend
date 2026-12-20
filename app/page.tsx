import { ArrowLeft, ArrowUpLeft, CalendarDays, MapPin } from "lucide-react";
import { Committee, EventRow, NewsCard, SectionTitle } from "@/components/common";
import { photos, posts } from "@/lib/content";
import { events } from "@/lib/events";

function Lines() {
  return (
    <svg
      className="lines"
      viewBox="0 0 1350 530"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {Array.from({ length: 17 }, (_, i) => (
        <path
          key={i}
          d={`M-30 ${90 + i * 18} C330 ${630 - i * 14} 570 ${-200 + i * 38} 800 ${295 + i * 13} S1180 ${640 - i * 7} 1400 ${410 - i * 6}`}
          stroke="currentColor"
          strokeWidth=".85"
        />
      ))}
      {[
        [599, 223],
        [650, 211],
        [710, 241],
        [791, 305],
        [827, 389],
        [760, 379],
        [723, 309],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill="currentColor" />
      ))}
    </svg>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <Lines />
        <div className="wrap heroGrid">
          <div className="heroCopy">
            <div className="kicker">
              <span />
              ایرناگ
            </div>
            <h1>
              گروه گردانندگان
              <br />
              <em>شبکهٔ اینترنت ایران</em>
            </h1>
            <p>
              جایی برای دیدار متخصصان شبکه، گفت‌وگو دربارهٔ چالش‌های اینترنت ایران و یادگیری از تجربه‌های
              یکدیگر.
            </p>
            <div className="actions">
              <a className="button" href="/irnog">
                مرور همایش‌ها <ArrowLeft size={19} />
              </a>
              <a className="ghost" href="/about">
                آشنایی با ایرناگ <ArrowUpLeft size={18} />
              </a>
            </div>
          </div>
          <a className="featured" href="/irnog/7">
            <img
              src={"/events/" + photos[0][0] + ".jpg"}
              alt={photos[0][1]}
              width="1800"
              height="1013"
              fetchPriority="high"
            />
            <div className="featureText">
              <div>
                <strong>هفتمین همایش ایرناگ</strong>
                <div>
                  <span>
                    <MapPin />
                    اصفهان
                  </span>
                  <span>
                    <CalendarDays />
                    ۱۸ اردیبهشت ۱۴۰۴
                  </span>
                </div>
              </div>
              <span className="play">
                <ArrowUpLeft size={22} />
              </span>
            </div>
          </a>
        </div>
      </section>
      <section className="wrap block" id="news">
        <SectionTitle title="تازه‌های ایرناگ" link="/news" label="همهٔ اخبار" />
        <div className="cards">
          {posts.slice(0, 3).map((p) => (
            <NewsCard post={p} key={p.id} />
          ))}
        </div>
      </section>
      <section className="tint" id="events">
        <div className="wrap block">
          <SectionTitle title="همایش‌های اخیر" link="/irnog" label="همهٔ همایش‌ها" />
          {events.slice(0, 3).map((event) => (
            <EventRow event={event} key={event.id} />
          ))}
          <div className="actions">
            <a className="inline" href="/buyTicket">
              بلیت و ثبت‌نام
            </a>
            <a className="inline" href="/cfp">
              راهنمای ارسال پیشنهاد ارائه
            </a>
          </div>
        </div>
      </section>
      <section className="wrap block" id="committee">
        <SectionTitle title="کمیتهٔ برنامه‌ریزی" link="/committee" label="دربارهٔ کمیته" />
        <Committee />
      </section>
    </>
  );
}
