import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ADSENSE_CLIENT, ADSENSE_SCRIPT_SRC, AGE_TREATMENT_CHILD } from "@/lib/adsense";

describe("AdSense", () => {
  it("authorizes Google as the only direct seller in ads.txt", () => {
    const lines = readFileSync("public/ads.txt", "utf8").trim().split(/\r?\n/);
    expect(lines).toEqual(["google.com, pub-9542065245953914, DIRECT, f08c47fec0942fa0"]);
    expect(ADSENSE_CLIENT).toBe("ca-pub-9542065245953914");
  });

  it("loads adsbygoogle.js with the publisher ID", () => {
    expect(ADSENSE_SCRIPT_SRC).toBe(
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9542065245953914",
    );
  });

  it("tags every ad unit for child treatment (TFAT = 1)", () => {
    expect(AGE_TREATMENT_CHILD).toBe("1");
    const src = readFileSync("components/AdUnit.tsx", "utf8");
    expect(src).toContain("data-tag-for-age-treatment={AGE_TREATMENT_CHILD}");
  });

  it("has no ad unit outside components/AdUnit.tsx", () => {
    const files = ["app", "components"].flatMap((dir) =>
      (readdirSync(dir, { recursive: true }) as string[])
        .map((f) => `${dir}/${f.split("\\").join("/")}`)
        .filter((f) => f.endsWith(".tsx") && f !== "components/AdUnit.tsx"),
    );
    const offenders = files.filter((f) => /<ins\b/.test(readFileSync(f, "utf8")));
    expect(offenders).toEqual([]);
  });
});
