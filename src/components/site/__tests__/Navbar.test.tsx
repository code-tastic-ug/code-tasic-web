import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "../Navbar";

it("links to every section and the contact CTA", () => {
  render(<Navbar />);
  for (const [name, href] of [
    ["Leistungen", "/#leistungen"],
    ["Vorgehen", "/#vorgehen"],
    ["Referenzen", "/#referenzen"],
    ["Über uns", "/#ueber"],
    ["Erstgespräch buchen", "/#kontakt"],
  ]) {
    expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
  }
});

it("opens the mobile menu with the same links", async () => {
  render(<Navbar />);
  await userEvent.click(screen.getByRole("button", { name: "Menü öffnen" }));
  expect(screen.getAllByRole("link", { name: "Leistungen" }).length).toBeGreaterThan(1);
});

it("switches language", async () => {
  render(<Navbar />);
  await userEvent.click(screen.getByRole("button", { name: "EN" }));
  expect(screen.getByRole("link", { name: "Services" })).toBeInTheDocument();
});
