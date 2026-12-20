import { Page } from "@/components/common";
import { email } from "@/lib/content";
export const metadata = { title: "پیشنهاد ارائه" };
export default function CFP() {
  return (
    <Page title="پیشنهاد ارائه">
      <div className="prose">
        <div className="callout">
          <h2>فراخوان همایش هفتم پایان یافته است</h2>
          <p>
            فراخوان تازه‌ای برای همایش بعدی منتشر نشده است. زمان و شیوهٔ ارسال پیشنهاد در{" "}
            <a className="inline" href="/news">
              بخش اخبار
            </a>{" "}
            اعلام می‌شود.
          </p>
        </div>
        <h2>برای ارائه چه چیزی آماده کنم؟</h2>
        <p>
          یک مسئلهٔ واقعی شبکه را انتخاب کنید. در چکیده توضیح دهید چه مشکلی پیش آمد، چگونه آن را بررسی
          کردید و دیگر گردانندگان شبکه چه چیزی می‌توانند از تجربهٔ شما بیاموزند.
        </p>
        <p>
          برای آشنایی با موضوع‌های پیشین،{" "}
          <a className="inline" href="/irnog">
            برنامهٔ دوره‌ها
          </a>{" "}
          را مرور کنید. اگر دربارهٔ پیشنهاد خود پرسشی دارید، به دبیرخانه ایمیل بزنید.
        </p>
        <a className="button" href={email + "?subject=پرسش%20درباره%20ارائه"}>
          پرسش از دبیرخانه
        </a>
      </div>
    </Page>
  );
}
