import { ArrowLeft, ArrowUpLeft, CalendarDays, MapPin } from "lucide-react";
import { members, persianDate, social, type Post } from "@/lib/content";
import { fa, type EventInfo } from "@/lib/events";

export function Page({
  title,
  parent,
  summary,
  children,
}: {
  title: string;
  parent?: [string, string];
  summary?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="wrap inner">
      <nav className="trail" aria-label="مسیر صفحه">
        <a href="/">خانه</a>
        {parent && (
          <>
            <span>/</span>
            <a href={parent[1]}>{parent[0]}</a>
          </>
        )}
        <span>/</span>
        {title}
      </nav>
      <h1>{title}</h1>
      {summary && <p className="intro">{summary}</p>}
      {children}
    </div>
  );
}

export function SectionTitle({ title, link, label }: { title: string; link: string; label: string }) {
  return (
    <div className="sectionTitle">
      <h2>{title}</h2>
      <a className="textlink" href={link}>
        {label}
        <ArrowLeft size={18} />
      </a>
    </div>
  );
}

export function EventRow({ event: e }: { event: EventInfo }) {
  return (
    <a className="eventRow" href={"/irnog/" + e.id}>
      <strong>ایرناگ {fa(e.id)}</strong>
      <span>
        <MapPin />
        {e.city}
      </span>
      <span>
        <CalendarDays />
        {e.date}
      </span>
      <span className="details">
        برنامه و جزئیات <ArrowLeft />
      </span>
    </a>
  );
}

export function NewsCard({ post }: { post: Post }) {
  return (
    <article className="newsCard">
      <a href={"/news/" + post.id}>
        <div className="meta">
          <span>{post.category}</span>
          <time dateTime={post.date}>{persianDate(post.date)}</time>
        </div>
        <h3>{post.title}</h3>
        <p>{post.intro}</p>
        <span className="textlink">
          ادامهٔ خبر <ArrowLeft size={17} />
        </span>
      </a>
    </article>
  );
}

export function Committee() {
  return (
    <ul className="team">
      {members.map(([name, image, profile]) => {
        const person = (
          <>
            {image ? (
              <img loading="lazy" width="64" height="64" src={"/pics/" + image} alt="" />
            ) : (
              <span aria-hidden="true" className="initials">
                {name
                  .split(" ")
                  .map((part) => part[0])
                  .join(" ")}
              </span>
            )}
            <span>{name}</span>
          </>
        );
        return (
          <li key={name}>
            {profile ? (
              <a aria-label={"لینکدین " + name} href={"https://www.linkedin.com/in/" + profile + "/"}>
                {person}
                <ArrowUpLeft size={15} />
              </a>
            ) : (
              <div>{person}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// Local SVGs from Simple Icons 11.15.0 (CC0).
export function SocialLinks() {
  return (
    <div className="social">
      {social.map(([name, url, icon]) => (
        <a key={url} href={url} aria-label={name} title={name}>
          <img src={"/logo/" + icon + ".svg"} width="22" height="22" alt="" />
        </a>
      ))}
    </div>
  );
}
