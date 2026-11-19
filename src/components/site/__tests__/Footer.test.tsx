import { render, screen } from "@testing-library/react";
import Footer from "../Footer";

it("shows company address and legal links", () => {
  render(<Footer />);
  expect(screen.getByText(/65779 Kelkheim/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Impressum" })).toHaveAttribute("href", "/imprint");
  expect(screen.getByRole("link", { name: "Datenschutz" })).toHaveAttribute("href", "/datenschutz");
});
