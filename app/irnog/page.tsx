import { events } from "@/lib/events";
import { Page, EventRow } from "@/components/common";
import { Filter } from "@/components/interactive";
export const metadata = { title: "بایگانی همایش‌ها" };
export default function Archive() {
  return (
    <Page
      title="بایگانی همایش‌ها"
      summary="برنامهٔ هر دوره را ببینید یا نام یک سخنران، موضوع، شهر یا سال را جست‌وجو کنید."
    >
      <a className="inline" href="/gallery">گالری عکس همایش‌ها</a>
      <Filter
        label="جست‌وجو در همایش‌ها و ارائه‌ها"
        titles={events.map((e) =>
          ["ایرناگ", e.id, e.date, e.city, e.venue, e.summary, ...e.agenda.flat()].join(" "),
        )}
      >
        {events.map((e) => (
          <EventRow key={e.id} event={e} />
        ))}
      </Filter>
    </Page>
  );
}
