import { render, screen } from "@testing-library/react";
import Pains from "../Pains";

it("lists the three pain points", () => {
  render(<Pains />);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  expect(screen.getByText(/Wir müssten mal was mit KI machen/)).toBeInTheDocument();
});
