import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn";
import "./globals.css";
import { Appearance } from "@/components/appearance";
import { Navigation } from "@/components/interactive";
import { email, social } from "@/lib/content";
import { ArrowUp, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: { default: "ایرناگ | گروه گردانندگان شبکهٔ اینترنت ایران", template: "%s | ایرناگ" },
  description:
    "اخبار، برنامه و فیلم همایش‌های گروه گردانندگان شبکهٔ اینترنت ایران، شیوه‌نامه و راه‌های عضویت در ایرناگ.",
  icons: { icon: { url: "/logo/network.svg", type: "image/svg+xml" } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{const r=document.documentElement;let m;try{m=localStorage.getItem("irnog-theme")}catch{}if(m==="light"||m==="dark"){r.dataset.theme=m;r.dataset.manual=""}else r.dataset.theme=matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"})()`,
          }}
        />
      </head>
      <body id="top">
        <a className="skip" href="#main">
          پرش به متن اصلی
        </a>
        <Appearance>
          <Navigation />
          <main id="main">{children}</main>
          <footer>
            <div className="wrap">
              <div className="footgrid">
                <div>
                  <span className="brand" role="img" aria-label="ایرناگ" />
                  <strong>گروه گردانندگان شبکهٔ اینترنت ایران</strong>
                  <p>برای گفت‌وگو با دبیرخانه به ما ایمیل بزنید.</p>
                  <a href={email}>
                    <Mail size={17} />
                    <bdi>info@irnog.net</bdi>
                  </a>
                </div>
                <div>
                  <strong>دربارهٔ ایرناگ</strong>
                  <a href="/about">آشنایی با گروه</a>
                  <a href="/committee">کمیتهٔ برنامه‌ریزی</a>
                  <a href="/rules">شیوه‌نامه</a>
                </div>
                <div>
                  <strong>مشارکت</strong>
                  <a href="/membership">عضویت در گروه</a>
                  <a href="/buyTicket">بلیت همایش</a>
                  <a href="/cfp">ارسال پیشنهاد ارائه</a>
                </div>
                <div>
                  <strong>راه‌های ارتباطی</strong>
                  <div className="social">
                    {social.map(([name, url]) => (
                      <a key={url} href={url}>
                        {name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bottom">
                <div>
                  © گروه گردانندگان شبکهٔ اینترنت ایران
                  <small className="sponsor">
                    توسعهٔ وب‌سایت با حمایت <a href="https://hoopadcloud.com/">امن افزار هوپاد</a>
                  </small>
                </div>
                <a href="#top">
                  بالای صفحه <ArrowUp size={16} />
                </a>
              </div>
            </div>
          </footer>
        </Appearance>
      </body>
    </html>
  );
}
