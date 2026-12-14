import FaqList from "@/components/FaqList";
import HtmlBlock from "@/components/HtmlBlock";
import PageEffects from "@/components/PageEffects";
import { readContent } from "@/lib/content";

export default function HomePage() {
  const before = readContent("home-before-faq.html");
  const aside = readContent("home-faq-aside.html");
  const after = readContent("home-after-faq.html");

  return (
    <main style={{ background: "#F7F5EF", color: "#1C2B3A", fontSize: 16, lineHeight: 1.55 }}>
      <HtmlBlock html={before} />
      <section id="faq" style={{ padding: "0 0 96px" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 48 }}>
          <HtmlBlock html={aside} />
          <div style={{ flex: "1.6 1 560px" }}>
            <FaqList />
          </div>
        </div>
      </section>
      <HtmlBlock html={after} />
      <PageEffects />
    </main>
  );
}
