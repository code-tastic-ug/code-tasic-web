import config from "../../tailwind.config";

const colors = (config.theme?.extend?.colors ?? {}) as Record<
  string,
  Record<string, string>
>;

it("defines the brand palette from the spec", () => {
  expect(colors.brand).toMatchObject({
    green: "#62CD92",
    deep: "#1F7A4D",
    tint: "#EAF8F0",
    tintLine: "#BFE8D1",
    ink: "#0F172A",
    text: "#475569",
    muted: "#64748B",
    line: "#E2E8F0",
    bg: "#F8FAFC",
    purple: "#7C3AED",
  });
});

it("maps heading and body fonts to CSS variables", () => {
  const fonts = config.theme?.extend?.fontFamily as Record<string, string[]>;
  expect(fonts.heading[0]).toBe("var(--font-heading)");
  expect(fonts.body[0]).toBe("var(--font-body)");
});
