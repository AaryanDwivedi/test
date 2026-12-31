import { describe, expect, it } from "vitest";
import { greeting } from "./greeting";

describe("greeting", () => {
  it("greets by name", () => {
    expect(greeting("Aaryan")).toBe("Hello, Aaryan!");
  });

  it("falls back when the name is blank", () => {
    expect(greeting("   ")).toBe("Hello!");
  });
});
