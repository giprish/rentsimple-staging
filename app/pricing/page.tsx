import FeeCalculator from "@/components/FeeCalculator";
import HtmlBlock from "@/components/HtmlBlock";
import { readContent } from "@/lib/content";

export const metadata = {
  title: "RentSimple — Pricing",
  description: "Simple pricing and serious guarantees for Northern Virginia property management.",
};

export default function PricingPage() {
  return (
    <main style={{ background: "#F7F5EF", color: "#1C2B3A", fontSize: 16, lineHeight: 1.55 }}>
      <HtmlBlock html={readContent("pricing-before-calc.html")} />
      <FeeCalculator />
      <HtmlBlock html={readContent("pricing-after-calc.html")} />
    </main>
  );
}
