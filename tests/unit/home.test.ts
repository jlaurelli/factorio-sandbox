import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";

const html = readFileSync(resolve(__dirname, "../../index.html"), "utf-8");
const { document } = new JSDOM(html).window;

describe("home page", () => {
  it("has the FACTORIO WORKS title", () => {
    expect(document.title).toContain("FACTORIO WORKS");
  });

  it("has exactly one h1 reading FACTORIO WORKS", () => {
    const h1s = document.querySelectorAll("h1");
    expect(h1s.length).toBe(1);
    expect(h1s[0].textContent?.trim()).toBe("FACTORIO WORKS");
  });

  it("declares lang en", () => {
    expect(document.documentElement.lang).toBe("en");
  });
});
