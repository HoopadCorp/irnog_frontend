import { Committee, Page } from "@/components/common";
export const metadata = { title: "کمیتهٔ برنامه‌ریزی" };
export default function People() {
  return (
    <Page
      title="کمیتهٔ برنامه‌ریزی"
      summary="این کمیته موضوع نشست‌ها را بررسی می‌کند و با سخنرانان، میزبانان و حامیان همایش‌ها در ارتباط است."
    >
      <Committee />
      <div className="actions">
        <a className="inline" href="/rules">
          انتخاب اعضا و نحوهٔ تصمیم‌گیری
        </a>
        <a className="inline" href="/contact">
          ارتباط با دبیرخانه
        </a>
      </div>
      <p className="source">
        عکس وحید شهبازیان از{" "}
        <a className="inline" href="https://www.ligowave.com/training">
          معرفی مدرسان لیگُوویو
        </a>
      </p>
    </Page>
  );
}
