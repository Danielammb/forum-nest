import { describe, it, expect } from "vitest";
import { Slug } from "./slug.js";

describe("Slug", () => {
  describe("create", () => {
    it("should create a slug from a simple string", () => {
      const slug = Slug.createFromText("Hello World");
      expect(slug.value).toBe("hello-world");
    });
  });
});
