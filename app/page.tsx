import { ArrowLeft, ArrowUpLeft, CalendarDays, MapPin, Video } from "lucide-react";
import { Committee, NewsCard, SectionTitle } from "@/components/common";
import { photos, posts } from "@/lib/content";
import { events, fa } from "@/lib/events";

import { Network } from "@/components/network";

export default function Home() {
  const latest = events[0];
  return (
    <>
      <section className="mast">
        <div className="wrap mastBody">
          <div className="lead">
            <div className="eyebrow">انجمن فنی ایرناگ</div>
            <h1>
              گروه گردانندگان
              <br />
              شبکهٔ اینترنت <em>ایران</em>
            </h1>
            <p>
              متخصصان شبکه در ایرناگ گرد هم می‌آیند تا از تجربه‌های راهبری اینترنت در ایران بگویند و برای
              چالش‌های مشترک راه‌حل پیدا کنند.
            </p>
            <div className="actions">
              <a href="/irnog" className="button">
                مرور همایش‌ها <ArrowLeft size={19} />
              </a>
              <a href="/about" className="ghost">
                دربارهٔ ایرناگ <ArrowUpLeft size={18} />
              </a>
            </div>
          </div>
          <Network />
        </div>
      </section>
      <section className="archive" id="events">
        <div className="wrap">
          <div className="editions">
            <h2>آرشیو همایش‌ها</h2>
            <div>
              {events.map((e) => (
                <a href={"/irnog/" + e.id} key={e.id} aria-label={"ایرناگ " + fa(e.id) + "، " + e.city}>
                  {fa(e.id)}
                </a>
              ))}
            </div>
            <a className="textlink" href="/irnog">
              همهٔ همایش‌ها <ArrowLeft size={17} />
            </a>
          </div>
          <article className="spotlight">
            <div>
              <div className="eyebrow">آخرین همایش</div>
              <h2>
                ایرناگ {fa(latest.id)} در {latest.city}
              </h2>
              <div className="when">
                <span>
                  <CalendarDays size={17} />
                  {latest.date}
                </span>
                <span>
                  <MapPin size={17} />
                  {latest.venue}
                </span>
              </div>
              <p>{latest.summary}</p>
              <a href={"/irnog/" + latest.id} className="textlink">
                <Video size={20} /> برنامه، فیلم و کارگاه‌ها <ArrowLeft size={17} />
              </a>
            </div>
            <a className="hall" href={"/irnog/" + latest.id}>
              <img
                src={"/events/" + photos[0][0] + ".jpg"}
                alt={photos[0][1]}
                width="1800"
                height="1013"
              />
              {photos.slice(1, 3).map(([file, alt]) => (
                <img
                  key={file}
                  src={"/events/" + file + ".jpg"}
                  alt={alt}
                  width="900"
                  height="506"
                  loading="lazy"
                />
              ))}
              <ArrowUpLeft />
            </a>
          </article>
        </div>
      </section>
      <section className="wrap block" id="news">
        <SectionTitle title="تازه‌های ایرناگ" link="/news" label="همهٔ اخبار" />
        <div className="bulletins">
          {posts.slice(0, 3).map((p) => (
            <NewsCard post={p} key={p.id} />
          ))}
        </div>
      </section>
      <section className="tint" id="committee">
        <div className="wrap block">
          <SectionTitle title="کمیتهٔ برنامه‌ریزی" link="/committee" label="دربارهٔ کمیته" />
          <Committee />
        </div>
      </section>
      <nav className="wrap participate" aria-label="مشارکت در ایرناگ">
        {[
          ["عضویت در ایرناگ", "/membership"],
          ["بلیت و ثبت‌نام", "/buyTicket"],
          ["ارسال پیشنهاد ارائه", "/cfp"],
        ].map(([name, path]) => (
          <a href={path} key={path}>
            {name}
            <ArrowLeft size={19} />
          </a>
        ))}
      </nav>
    </>
  );
}
