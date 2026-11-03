// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "../src/i18n/LanguageContext.jsx";
import { Footer } from "../src/components/layout/Footer.jsx";
import { SOCIAL_PROFILES } from "../src/components/ui/SocialIcons.jsx";
import { siteConfig } from "../src/config/site.config.js";

describe("Social profiles (Footer + /links)", () => {
  it("lists only confirmed profiles, in the site's order, straight from site.config.js", () => {
    const expected = ["tiktok", "youtube", "instagram", "facebook"].filter((id) => siteConfig.social[id]);
    expect(SOCIAL_PROFILES.map((p) => p.id)).toEqual(expected);
    for (const p of SOCIAL_PROFILES) expect(p.href).toBe(siteConfig.social[p.id]);
  });

  it("Footer shows one labelled external icon link per profile", () => {
    const { container } = render(
      <LanguageProvider>
        <MemoryRouter>
          <Footer />
        </MemoryRouter>
      </LanguageProvider>,
    );
    const anchors = [...container.querySelectorAll("a[data-social]")];
    expect(anchors.map((a) => a.dataset.social)).toEqual(SOCIAL_PROFILES.map((p) => p.id));
    for (const a of anchors) {
      expect(a.getAttribute("href")).toBe(siteConfig.social[a.dataset.social]);
      expect(a.getAttribute("target")).toBe("_blank");
      expect(a.getAttribute("rel")).toContain("noopener");
      expect(a.getAttribute("aria-label")).toBeTruthy();
    }
  });
});
