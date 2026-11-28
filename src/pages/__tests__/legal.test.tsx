import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Privacy from "../Privacy";
import Imprint from "../Imprint";

vi.mock("next/head", () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

it("privacy page has no analytics claim and mentions the contact form", () => {
  const { container } = render(<Privacy />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Datenschutzerklärung");
  expect(container.textContent).not.toContain("Google Analytics");
  expect(container.textContent).toContain("Kontaktformular");
  expect(container.textContent).toContain("SendGrid");
});

it("imprint shows company data and links to privacy", () => {
  render(<Imprint />);
  expect(screen.getByText(/HRB 9543/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Datenschutz" })).toHaveAttribute("href", "/datenschutz");
  expect(screen.queryByText(/Google Analytics/)).toBeNull();
});

it("privacy page names the providers and the US transfer basis", () => {
  const { container } = render(<Privacy />);
  expect(container.textContent).toContain("Vercel");
  expect(container.textContent).toContain("Twilio");
  expect(container.textContent).toContain("Standardvertragsklauseln");
  expect(container.textContent).not.toContain("findet auf Servern in der EU statt");
});
