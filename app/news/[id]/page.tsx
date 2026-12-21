import { fa } from "@/lib/events";
import { channel, posts, persianDate } from "@/lib/content";
import { Page } from "@/components/common";
import { notFound } from "next/navigation";
import { ArrowUpLeft } from "lucide-react";

type Props = { params: Promise<{ id: string }> };
export const generateStaticParams = () => posts.map((p) => ({ id: String(p.id) }));
async function postFor({ params }: Props) {
  const { id } = await params;
  return posts.find((p) => String(p.id) === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await postFor(props);
  return { title: p.title, description: p.intro };
}
export default async function Story(props: Props) {
  const p = await postFor(props);
  return (
    <Page title={p.title} parent={["اخبار", "/news"]}>
      <article className="prose">
        <div className="meta">
          <span>{p.category}</span>
          <time dateTime={p.date}>{persianDate(p.date)}</time>
        </div>
        {p.report && (
          <p className="meta">
            برگرفته از {p.report.publisher} · نویسندهٔ گزارش اصلی: {p.report.author}
          </p>
        )}
        {p.id === 359 && <img src="/events/group.jpg" alt="عکس گروهی همایش اصفهان" />}
        <p>{p.intro}</p>
        <p>{p.text}</p>
        <div className="actions">
          <a className="button" href={p.link[1]}>
            {p.link[0]}
            <ArrowUpLeft size={18} />
          </a>
          {p.report && (
            <a className="inline" href={"/irnog/" + p.report.event}>
              برنامهٔ ایرناگ {fa(p.report.event)}
            </a>
          )}
          {typeof p.id === "number" && (
            <a className="inline" href={channel + "/" + p.id}>
              اصل خبر در تلگرام
            </a>
          )}
        </div>
      </article>
    </Page>
  );
}
