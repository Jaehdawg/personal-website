import { render, screen, fireEvent } from "@testing-library/react";
import Contact from "@/pages/contact";
import Founder from "@/pages/contact/founder";
import Speaking from "@/pages/contact/speaking";

const fetchMock = jest.fn();
global.fetch = fetchMock;

beforeEach(() => fetchMock.mockReset());

test("retains a general inquiry path", () => {
  render(<Contact />);
  expect(screen.getByLabelText("Phone (optional)")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Send message" })
  ).toBeInTheDocument();
});

test.each([
  [
    Speaking,
    "speaking",
    [
      "Event or organization",
      "Event date or timeframe",
      "Who will be in the audience?",
      "What should attendees take away?",
    ],
  ],
  [
    Founder,
    "founder",
    [
      "What are you building?",
      "What have you already tried?",
      "What decision are you stuck on?",
    ],
  ],
] as const)(
  "sends the appropriate %s inquiry payload",
  async (Page, kind, fields) => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ accepted: true }),
    });
    render(<Page />);
    for (const [label, value] of [
      ["Name", "Test Visitor"],
      ["Email", "visitor@example.com"],
      ...fields.map((f) => [f, "Test answer"]),
    ]) {
      fireEvent.change(screen.getByLabelText(label!), { target: { value } });
    }
    fireEvent.click(screen.getByRole("button", { name: /send .* inquiry/i }));
    expect(await screen.findByRole("status")).toHaveTextContent(
      "Your message was sent"
    );
    expect(fetchMock.mock.calls[0][0]).toBe("/api/submit/");
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({
      kind,
      message: "Test answer",
    });
  }
);

test("keeps entries and does not report success on an HTTP failure", async () => {
  fetchMock.mockResolvedValue({ ok: false, json: async () => ({}) });
  render(<Contact />);
  fireEvent.change(screen.getByLabelText("Name"), {
    target: { value: "Test Visitor" },
  });
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "visitor@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Message"), {
    target: { value: "Keep this" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "could not be sent"
  );
  expect(screen.getByLabelText("Message")).toHaveValue("Keep this");
});
