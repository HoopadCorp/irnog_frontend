import original from "@/lib/original-rules.json";
import { Page } from "@/components/common";
import { RulesMarkDownText } from "@/lib/rules";
export const metadata = { title: "شیوه‌نامهٔ ایرناگ" };
const sections = RulesMarkDownText.trim().split(/^\*\*(.+?)\*\*$/m);
export default function Rules() {
  return (
    <Page title="شیوه‌نامهٔ ایرناگ">
      <div className="prose">
        <nav className="actions" aria-label="بخش‌های شیوه‌نامه">
          {[1, 3, 5].map((i) => (
            <a key={i} className="inline" href={"#part" + i}>
              {sections[i]}
            </a>
          ))}
        </nav>
        {[1, 3, 5].map((i) => (
          <section id={"part" + i} key={i}>
            <h2>{sections[i]}</h2>
            <ul>
              {sections[i + 1]
                .split("\n")
                .filter((s) => s.trim())
                .map((line, n) => (
                  <li key={n} className={line.startsWith("  ") ? "note" : ""}>
                    {line.replace(/^\s*- /, "").replaceAll("**", "")}
                  </li>
                ))}
            </ul>
          </section>
        ))}
        <details id="original">
          <summary className="inline">متن اصلی شیوه‌نامه</summary>
          {original.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </details>
      </div>
    </Page>
  );
}
