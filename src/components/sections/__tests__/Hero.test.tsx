import { render, screen } from "@testing-library/react";
import Hero from "../Hero";

it("renders headline, both CTAs and the example card", () => {
  render(<Hero />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "KI, die in Ihrem Betrieb wirklich ankommt."
  );
  expect(screen.getByRole("link", { name: /Kostenloses Erstgespräch/ })).toHaveAttribute(
    "href",
    "#kontakt"
  );
  expect(screen.getByRole("link", { name: "So arbeiten wir" })).toHaveAttribute(
    "href",
    "#vorgehen"
  );
  expect(screen.getByText("7731 · Schwarz · 40 Stk.")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Freigeben & senden" })).toHaveAttribute(
    "aria-disabled",
    "true"
  );
});
