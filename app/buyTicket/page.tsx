import { Page } from "@/components/common";
import { channel } from "@/lib/content";
export const metadata = { title: "بلیت و ثبت‌نام همایش" };
export default function Tickets() {
  return (
    <Page title="بلیت و ثبت‌نام همایش">
      <div className="prose">
        <div className="callout">
          <h2>ثبت‌نام باز نیست</h2>
          <p>
            هفتمین همایش در ۱۸ اردیبهشت ۱۴۰۴ در اصفهان برگزار شد. برای دورهٔ بعد تاریخ ثبت‌نام یا فروش
            بلیت اعلام نشده است.
          </p>
          <a className="button" href={channel}>
            پیگیری اطلاعیه‌های ثبت‌نام
          </a>
        </div>
        <h2>دورهمی ایرناگ</h2>
        <p>
          تازه‌ترین اطلاعیه برای{" "}
          <a className="inline" href="/news/371">
            جذب حامی مالی دورهمی
          </a>{" "}
          است. جزئیات حضور در این نشست هنوز منتشر نشده است.
        </p>
        <p>
          اگر به دنبال عضویت در گروه هستید، از{" "}
          <a className="inline" href="/membership">
            راهنمای عضویت
          </a>{" "}
          شروع کنید.
        </p>
        <a className="inline" href="/irnog/7">
          برنامه و فیلم همایش هفتم
        </a>
      </div>
    </Page>
  );
}
