import { Page } from "@/components/common";
import { bot } from "@/lib/content";
export const metadata = { title: "عضویت در ایرناگ" };
export default function Membership() {
  return (
    <Page
      title="عضویت در ایرناگ"
      summary="درخواست عضویت و احراز هویت از راه ربات رسمی ایرناگ در تلگرام انجام می‌شود."
    >
      <div className="prose">
        <ol>
          <li>
            با{" "}
            <a className="inline" href="/rules">
              شیوه‌نامهٔ گروه
            </a>{" "}
            و نحوهٔ مشارکت اعضا آشنا شوید.
          </li>
          <li>
            ربات <bdi dir="ltr">@irnogbot</bdi> را در تلگرام باز کنید و دکمهٔ شروع را بزنید.
          </li>
          <li>مراحل احراز هویت و ثبت درخواست را در ربات دنبال کنید.</li>
        </ol>
        <div className="actions">
          <a className="button" href={bot}>
            شروع درخواست عضویت
          </a>
          <a className="inline" href="/news/365">
            اطلاعیهٔ عضویت
          </a>
        </div>
        <h2>قصد شرکت در همایش را دارید؟</h2>
        <p>
          ثبت‌نام همایش جدا از عضویت در گروه است.{" "}
          <a href="/buyTicket" className="inline">
            وضعیت ثبت‌نام همایش
          </a>{" "}
          را ببینید.
        </p>
      </div>
    </Page>
  );
}
