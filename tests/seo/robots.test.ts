import { describe, expect, it } from "vitest";
import robots from "@/app/robots";

describe("robots.txt", () => {
  it("keeps the dashboard in every language, admin and the API out of crawls", () => {
    const [rules] = robots().rules as { userAgent: string; allow: string; disallow: string[] }[];
    expect(rules.allow).toBe("/");
    expect(rules.disallow).toEqual(["/dashboard", "/fr/tableau-de-bord", "/es/mi-cuenta", "/pt/minha-conta", "/admin", "/api/"]);
  });

  it("lets the AdSense crawler (Mediapartners-Google) read every page", () => {
    const rules = robots().rules as { userAgent: string; allow: string; disallow: string[] }[];
    const adsense = rules.find((r) => r.userAgent === "Mediapartners-Google");
    expect(adsense?.allow).toBe("/");
    expect(adsense?.disallow).toEqual(rules[0].disallow);
  });
});
