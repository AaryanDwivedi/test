import { expect, it } from "vitest";
import { greeting } from "./greeting";

// Fails on purpose (practice run): the real greeting is "Hello, Aaryan!".
it("breaks on purpose", () => {
  expect(greeting("Aaryan")).toBe("Goodbye, Aaryan!");
});
