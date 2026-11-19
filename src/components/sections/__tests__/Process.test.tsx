import { render, screen } from "@testing-library/react";
import Process from "../Process";

it("renders the four steps in order", () => {
  const { container } = render(<Process />);
  expect(container.querySelector("#vorgehen")).not.toBeNull();
  const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
  expect(titles).toEqual(["Erstgespräch", "Potenzialanalyse", "Pilot im echten Betrieb", "Rollout & Betrieb"]);
});
