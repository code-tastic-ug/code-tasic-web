import { render, screen } from "@testing-library/react";
import Services from "../Services";

it("renders four packages with prices and links", () => {
  const { container } = render(<Services />);
  expect(container.querySelector("#leistungen")).not.toBeNull();
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
  expect(screen.getByText("4.900 € netto")).toBeInTheDocument();
  expect(screen.getByText("ab 490 € / Monat")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Analyse anfragen/ })).toHaveAttribute("href", "#kontakt");
  expect(screen.getByRole("link", { name: /Beispiele ansehen/ })).toHaveAttribute("href", "#referenzen");
});
