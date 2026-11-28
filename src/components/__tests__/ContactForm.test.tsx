import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import ContactForm from "../ContactForm";

const okFetch = (status = 200) =>
  vi.spyOn(global, "fetch").mockImplementation(async (input) =>
    String(input).includes("/api/contact-token")
      ? new Response(JSON.stringify({ token: "tok" }), { status: 200 })
      : new Response("{}", { status })
  );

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
  const fetchSpy = okFetch();
  render(<ContactForm />);
  await userEvent.click(screen.getByRole("button", { name: "Erstgespräch anfragen" }));
  expect(await screen.findByText("Bitte Ihren Namen eingeben")).toBeInTheDocument();
  expect(fetchSpy.mock.calls.map((c) => String(c[0]))).not.toContain("/api/contact");
});

it("posts the new field set and shows inline success", async () => {
  const fetchSpy = okFetch();
  render(<ContactForm />);
  await fill();
  await userEvent.click(screen.getByRole("button", { name: "Erstgespräch anfragen" }));
  expect(await screen.findByRole("status")).toHaveTextContent(
    "Danke! Ich melde mich innerhalb eines Werktags."
  );
  const post = fetchSpy.mock.calls.find((c) => String(c[0]) === "/api/contact")!;
  const body = JSON.parse((post[1] as RequestInit).body as string);
  expect(body).toEqual({
    name: "Anna Beispiel",
    company: "",
    contact: "anna@beispiel.de",
    message: "Angebote schreiben dauert ewig.",
    website: "",
    language: "de",
    token: "tok",
  });
});

it("keeps the input and shows a fallback on server error", async () => {
  okFetch(500);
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

it("fetches the form token once the visitor starts typing", async () => {
  const fetchSpy = okFetch();
  render(<ContactForm />);
  expect(fetchSpy).not.toHaveBeenCalled();
  await userEvent.type(screen.getByLabelText("Name"), "A");
  await userEvent.type(screen.getByLabelText("Unternehmen"), "B");
  expect(fetchSpy.mock.calls.filter((c) => String(c[0]).includes("/api/contact-token"))).toHaveLength(1);
});
