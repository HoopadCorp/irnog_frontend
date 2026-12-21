import { channel, posts } from "@/lib/content";
import { NewsCard, Page } from "@/components/common";
import { Filter } from "@/components/interactive";
export const metadata = { title: "اخبار و اطلاعیه‌ها" };
export default function News() {
  return (
    <Page title="اخبار و اطلاعیه‌ها">
      <p>
        گزیده‌ای از مطالب{" "}
        <a className="inline" href={channel}>
          کانال رسمی ایرناگ
        </a>{" "}
        و گزارش‌های رایپ لبز و پیوست به ترتیب تاریخ انتشار
      </p>
      <div className="cards">
        <Filter
          label="جست‌وجو در خبرها"
          titles={posts.map((p) =>
            [p.category, p.title, p.intro, p.text, p.report?.publisher, p.report?.author].join(" "),
          )}
        >
          {posts.map((p) => (
            <NewsCard post={p} key={p.id} />
          ))}
        </Filter>
      </div>
    </Page>
  );
}
