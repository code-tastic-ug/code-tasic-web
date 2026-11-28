import { render } from "@testing-library/react";
import { vi } from "vitest";
import Home from "../../pages/index";

vi.mock("next/head", () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

it("renders all sections in spec order", () => {
  const { container } = render(<Home />);
  const ids = Array.from(container.querySelectorAll("section[id]")).map((s) => s.id);
  expect(ids).toEqual(["leistungen", "vorgehen", "referenzen", "ueber", "kontakt"]);
  expect(container.querySelector("h1")).not.toBeNull();
});
