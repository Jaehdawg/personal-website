import { render, screen, within } from "@testing-library/react";
import Index from "@/pages/index";

test("shows the homepage with separate inquiry paths and seven footer logos", () => {
  render(<Index />);
  expect(
    screen.getByRole("heading", { level: 1, name: /^Matt Jaeh\s*\.$/ })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /send a speaking inquiry/i })
  ).toHaveAttribute("href", "/contact/speaking/");
  expect(
    screen.getByRole("link", { name: /ask about founder advice/i })
  ).toHaveAttribute("href", "/contact/founder/");
  const coverage = screen.getByRole("region", {
    name: "Coverage and recognition",
  });
  expect(within(coverage).getAllByRole("link")).toHaveLength(7);
  expect(within(coverage).queryByRole("heading")).toBeNull();
  expect(coverage.previousElementSibling).toHaveAttribute("id", "contact");
});
