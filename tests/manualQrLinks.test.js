import { describe, it, expect } from "vitest";
import { readFileSync, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const vercel = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));

// Printed QR codes on product boxes point at these short links, so they must
// never break. Change the PDF behind them, not the link.
const MANUAL_LINKS = [
  { path: "/topo", pdf: "/manuales/HDMI-TOPO-manual-v2.pdf" },
  { path: "/ekg", pdf: "/manuales/hdmi-ekg.pdf" },
];

describe("Product manual short links (printed QR codes)", () => {
  for (const { path, pdf } of MANUAL_LINKS) {
    it(`${path} and ${path}/ redirect (temporary) to ${pdf}`, () => {
      for (const source of [path, `${path}/`]) {
        const rule = vercel.redirects.find((r) => r.source === source);
        expect(rule, source).toBeDefined();
        expect(rule.destination).toBe(pdf);
        expect(rule.permanent).toBe(false);
      }
    });

    it(`${pdf} exists in public/ and is a real PDF`, () => {
      const file = join(root, "public", pdf);
      expect(existsSync(file)).toBe(true);
      expect(statSync(file).size).toBeGreaterThan(10_000);
      expect(readFileSync(file).subarray(0, 5).toString()).toBe("%PDF-");
    });
  }
});
