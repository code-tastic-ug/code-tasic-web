import { render, screen } from "@testing-library/react";
import Faq from "../Faq";

it("shows all four answers without interaction", () => {
  render(<Faq />);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
  expect(screen.getByText(/4\.900 € netto/)).toBeVisible();
});
