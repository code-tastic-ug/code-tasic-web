import { render, screen } from "@testing-library/react";
import References from "../References";

it("features Taleio and two smaller cases", () => {
  render(<References />);
  expect(screen.getByText(/Personalisierte Hörgeschichten/)).toBeInTheDocument();
  expect(screen.getByText("B2B-Self-Service für Streaming-Partner")).toBeInTheDocument();
  expect(screen.getByText("Digitales Medienarchiv mit eigenem CMS")).toBeInTheDocument();
  expect(screen.getByText("LLM-Pipeline")).toBeInTheDocument();
});

it("features the Piano Rooms booking system as a second AI case", () => {
  render(<References />);
  expect(screen.getByText(/Proberäume buchen/)).toBeInTheDocument();
  expect(screen.getByText("Automatische Freigabe")).toBeInTheDocument();
  expect(screen.getAllByRole("article")).toHaveLength(4);
});
