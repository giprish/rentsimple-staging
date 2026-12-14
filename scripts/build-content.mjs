import fs from "fs";
import path from "path";

const srcDir = "C:/Users/ADMIN/AppData/Local/Temp/rentsimple-extract/unpacked";
const outDir = path.resolve("content");
fs.mkdirSync(outDir, { recursive: true });

const areas = [
  "Arlington",
  "Alexandria",
  "Fairfax",
  "Ashburn",
  "McLean",
  "Herndon",
  "Reston",
  "Gainesville",
  "Haymarket",
  "Bristow",
  "Chantilly",
  "Aldie",
  "Burke",
  "Stone Ridge",
  "Willowsford",
  "Lenah Mill",
  "One Loudoun",
  "Springfield",
  "Falls Church",
];

function clean(html) {
  const cut = html.indexOf('<sc-if data-dc-static');
  let out = cut >= 0 ? html.slice(0, cut) : html;
  out = out.replace(/^<\/helmet>\s*/, "");
  out = out.replace(/\{\{brand\}\}/g, "#0F2A44");
  out = out.replace(/\{\{accent\}\}/g, "#00A8E1");
  out = out.replace(/sc-camel-view-box/g, "viewBox");
  out = out.replace(/sc-camel-on-click="[^"]*"/g, "");
  out = out.replace(/sc-camel-on-change="[^"]*"/g, "");
  out = out.replace(/<sc-raw-select/g, "<select");
  out = out.replace(/<\/sc-raw-select>/g, "</select>");
  out = out.replace(/<\/?sc-raw-table/g, (m) => m.replace("sc-raw-", ""));
  out = out.replace(/<\/?sc-raw-thead/g, (m) => m.replace("sc-raw-", ""));
  out = out.replace(/<\/?sc-raw-tbody/g, (m) => m.replace("sc-raw-", ""));
  out = out.replace(/<\/?sc-raw-tr/g, (m) => m.replace("sc-raw-", ""));
  out = out.replace(/<\/?sc-raw-th/g, (m) => m.replace("sc-raw-", ""));
  out = out.replace(/<\/?sc-raw-td/g, (m) => m.replace("sc-raw-", ""));
  out = out.replace(/href="Pricing\.dc\.html"/g, 'href="/pricing"');
  out = out.replace(/href="Main\.dc\.html#estimate"/g, 'href="/#estimate"');
  out = out.replace(/href="Main\.dc\.html#areas"/g, 'href="/#areas"');
  out = out.replace(/href="Main\.dc\.html"/g, 'href="/"');
  out = out.replace(/href="Menu\.dc\.html"/g, 'href="/#menu"');
  out = out.replace(
    /<sc-for list="\{\{areas\}\}" as="a" hint-placeholder-count="20"><a href="#" class="chip">\{\{a\}\}<\/a><\/sc-for>/g,
    areas.map((a) => `<a href="/#areas" class="chip">${a}</a>`).join(""),
  );
  return out;
}

function splitAfterHeader(html) {
  const marker = "</header>";
  const i = html.indexOf(marker);
  return html.slice(i + marker.length);
}

const home = clean(fs.readFileSync(path.join(srcDir, "RentSimple_PM_Homepage_menu_and_pricing_redesign_H.body.html"), "utf8"));
const pricing = clean(fs.readFileSync(path.join(srcDir, "RentSimple_PM_Homepage_menu_and_pricing_redesign_P.body.html"), "utf8"));

const homeBody = splitAfterHeader(home);
const faqStart = homeBody.indexOf("<!-- FAQ -->");
const faqEnd = homeBody.indexOf("<!-- Final CTA -->");
if (faqStart < 0 || faqEnd < 0) throw new Error("FAQ markers missing");

const beforeFaq = homeBody.slice(0, faqStart);
const faqBlock = homeBody.slice(faqStart, faqEnd);
const afterFaq = homeBody.slice(faqEnd);

const faqHeading = faqBlock.match(/<div style="flex: 1 1 320px">[\s\S]*?<\/div>/);
if (!faqHeading) throw new Error("FAQ heading missing");

fs.writeFileSync(path.join(outDir, "home-before-faq.html"), beforeFaq);
fs.writeFileSync(path.join(outDir, "home-faq-aside.html"), faqHeading[0]);
fs.writeFileSync(path.join(outDir, "home-after-faq.html"), afterFaq);

const pricingBody = splitAfterHeader(pricing);
const calcStart = pricingBody.indexOf("<!-- Calculator -->");
const feesStart = pricingBody.indexOf("<!-- One-time fees -->");
if (calcStart < 0 || feesStart < 0) throw new Error("Pricing markers missing");
fs.writeFileSync(path.join(outDir, "pricing-before-calc.html"), pricingBody.slice(0, calcStart));
fs.writeFileSync(path.join(outDir, "pricing-after-calc.html"), pricingBody.slice(feesStart));

console.log("home before", beforeFaq.length, "after", afterFaq.length);
console.log("pricing before", pricingBody.slice(0, calcStart).length, "after", pricingBody.slice(feesStart).length);
console.log("leftover templates", (beforeFaq + afterFaq + pricingBody).match(/\{\{[^}]+\}\}/g));

