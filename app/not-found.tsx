export default function NotFound() {
  return (
    <div className="wrap inner">
      <h1>صفحه پیدا نشد</h1>
      <p>
        ممکن است نشانی تغییر کرده باشد. با جست‌وجو در بایگانی همایش‌ها یا اخبار، مطلب مورد نظر را پیدا
        کنید.
      </p>
      <div className="actions">
        <a className="button" href="/">
          بازگشت به خانه
        </a>
        <a className="inline" href="/irnog">
          همایش‌ها
        </a>
        <a className="inline" href="/news">
          اخبار
        </a>
      </div>
    </div>
  );
}
