import { render, screen } from "@testing-library/react";
import About from "../About";

it("shows Florian with placeholder until a photo exists", () => {
  render(<About />);
  expect(screen.getByText("Florian Klotz, Geschäftsführer")).toBeInTheDocument();
  expect(screen.getByText("Foto folgt")).toBeInTheDocument();
  expect(screen.getByText(/seit 2011/)).toBeInTheDocument();
});

it("renders the photo when given", () => {
  render(<About photoSrc="/florian.jpg" />);
  expect(screen.getByRole("img", { name: /Florian Klotz/ })).toHaveAttribute("src", "/florian.jpg");
});
