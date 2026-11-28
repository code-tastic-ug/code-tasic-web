import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import ContactForm from "../ContactForm";

const fill = async () => {
  await userEvent.type(screen.getByLabelText("Name"), "Anna Beispiel");
  await userEvent.type(screen.getByLabelText("E-Mail oder Telefon"), "anna@beispiel.de");
  await userEvent.type(
    screen.getByLabelText(/Was kostet Sie gerade/),
    "Angebote schreiben dauert ewig."
  );
};

afterEach(() => vi.restoreAllMocks());

it("blocks submit without required fields", async () => {
  const fetchSpy = vi.spyOn(global, "fetch");
  render(<ContactForm />);
  await userEvent.click(screen.getByRole("button", { name: "Erstgespräch anfragen" }));
  expect(await screen.findByText("Bitte Ihren Namen eingeben")).toBeInTheDocument();
  expect(fetchSpy).not.toHaveBeenCalled();
});

it("posts the new field set and shows inline success", async () => {
  const fetchSpy = vi
    .spyOn(global, "fetch")
    .mockResolvedValue(new Response("{}", { status: 200 }));
  render(<ContactForm />);
  await fill();
  await userEvent.click(screen.getByRole("button", { name: "Erstgespräch anfragen" }));
  expect(await screen.findByRole("status")).toHaveTextContent(
    "Danke! Ich melde mich innerhalb eines Werktags."
  );
  const body = JSON.parse((fetchSpy.mock.calls[0][1] as RequestInit).body as string);
  expect(body).toEqual({
    name: "Anna Beispiel",
    company: "",
    contact: "anna@beispiel.de",
    message: "Angebote schreiben dauert ewig.",
    website: "",
    language: "de",
  });
});

it("keeps the input and shows a fallback on server error", async () => {
  vi.spyOn(global, "fetch").mockResolvedValue(new Response("{}", { status: 500 }));
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  render(<ContactForm />);
  await fill();
  await userEvent.click(screen.getByRole("button", { name: "Erstgespräch anfragen" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("+49 151 25940453");
  expect(screen.getByLabelText("Name")).toHaveValue("Anna Beispiel");
  expect(screen.getByRole("button", { name: "Erstgespräch anfragen" })).toBeEnabled();
  // A handled failure must not surface as an uncaught-looking error (Next's dev overlay shows console.error).
  expect(consoleError).not.toHaveBeenCalled();
});
