import de from "../locales/de.json";
import en from "../locales/en.json";

const flatten = (o: Record<string, unknown>, p = ""): string[] =>
  Object.entries(o).flatMap(([k, v]) =>
    typeof v === "object" && v !== null
      ? flatten(v as Record<string, unknown>, `${p}${k}.`)
      : [`${p}${k}`]
  );

const empty = (o: Record<string, unknown>): string[] =>
  Object.entries(o).flatMap(([k, v]) =>
    typeof v === "object" && v !== null
      ? empty(v as Record<string, unknown>)
      : v === ""
        ? [k]
        : []
  );

it("de and en have identical keys", () => {
  expect(flatten(de).sort()).toEqual(flatten(en).sort());
});

it("no value is empty", () => {
  expect(empty(de)).toEqual([]);
  expect(empty(en)).toEqual([]);
});
