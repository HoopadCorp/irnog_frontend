import { Page } from "@/components/common";
import { email, social } from "@/lib/content";
export const metadata = { title: "تماس با ما" };
export default function Contact() {
  return (
    <Page title="تماس با ما">
      <div className="prose">
        <h2>دبیرخانهٔ ایرناگ</h2>
        <p>
          برای پرسش دربارهٔ رویدادها، پیشنهاد میزبانی، حمایت مالی یا همکاری آموزشی با دبیرخانه مکاتبه
          کنید.
        </p>
        <a className="button" href={email} dir="ltr">
          info@irnog.net
        </a>
        <h2>ارتباط با گروه</h2>
        <p>برای پیگیری برنامه‌ها و دسترسی به فیلم‌ها از این کانال‌ها استفاده کنید.</p>
        <div className="actions">
          {social.map(([label, url]) => (
            <a className="inline" href={url} key={url}>
              {label}
            </a>
          ))}
        </div>
        <h2>حمایت از دورهمی</h2>
        <p>
          <a className="inline" href="/news/371">
            فراخوان حمایت مالی
          </a>{" "}
          شامل اطلاعات تماس هماهنگ‌کننده و جزئیات اولیهٔ دورهمی است.
        </p>
      </div>
    </Page>
  );
}
