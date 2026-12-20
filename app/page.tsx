import { ArrowLeft, ArrowUpLeft, CalendarDays, MapPin, Video } from "lucide-react";
import { Committee, NewsCard, SectionTitle } from "@/components/common";
import { photos, posts } from "@/lib/content";
import { events, fa } from "@/lib/events";

function Network() {
  const nodes = [
    [40, 150],
    [100, 312],
    [91, 84],
    [164, 242],
    [178, 46],
    [242, 362],
    [310, 72],
    [372, 318],
    [452, 94],
    [490, 246],
    [554, 164],
    [490, 369],
    [338, 415],
    [77, 422],
    [5, 245],
    [535, 32],
    [570, 330],
    [28, 28],
  ];
  const links = [
    [0, 1],
    [0, 2],
    [2, 3],
    [3, 1],
    [3, 5],
    [2, 4],
    [4, 6],
    [5, 7],
    [6, 8],
    [7, 9],
    [8, 10],
    [10, 9],
    [9, 11],
    [7, 11],
    [11, 12],
    [12, 5],
    [5, 13],
    [13, 1],
    [14, 1],
    [14, 0],
    [8, 15],
    [15, 10],
    [11, 16],
    [16, 9],
    [17, 0],
    [17, 2],
    [3, 4],
    [8, 9],
    [2, 1],
    [6, 7],
    [3, 9],
    [1, 5],
    [8, 7],
    [14, 3],
    [13, 14],
    [6, 9],
    [4, 8],
    [12, 7],
    [10, 16],
  ];
  return (
    <svg className="network" viewBox="0 0 580 450" aria-hidden="true">
      <g fill="none" stroke="#6c97c8" strokeWidth=".8">
        {[152, 185, 216].map((r) => (
          <circle
            key={r}
            cx="286"
            cy="224"
            r={r}
            opacity=".29"
            strokeDasharray={r === 185 ? "3 5" : undefined}
          />
        ))}
        {links.map(([a, b]) => (
          <line
            key={a + "-" + b}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            opacity=".37"
          />
        ))}
      </g>
      <path
        d="M5 245L100 312 242 362 372 318 452 94 554 164M91 84L164 242 490 246 570 330"
        fill="none"
        stroke="#f47b20"
        strokeWidth="1.1"
        opacity=".8"
      />
      {nodes.map(([x, y], i) => (
        <g key={x + "-" + y} fill={i % 3 === 0 ? "#9ebadc" : "#ff913e"}>
          <circle cx={x} cy={y} r="9" opacity=".12" />
          <circle cx={x} cy={y} r={i % 3 === 0 ? 2.5 : 3.5} />
        </g>
      ))}
      <image href="/logo/network.svg" x="158" y="96" width="256" height="256" />
    </svg>
  );
}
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
