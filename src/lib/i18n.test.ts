import { describe, expect, it } from "vitest";
import { getLanguage, supportedLanguages } from "./i18n";
describe("language helpers", () => {
  it("supports English, Hindi and Hinglish", () => expect(supportedLanguages).toEqual(["en", "hi", "hing"]));
  it("defaults unknown language values to English", () => expect(getLanguage("fr")).toBe("en"));
  it("preserves supported languages", () => expect(getLanguage("hi")).toBe("hi"));
});