import { fireEvent, render, screen } from "@testing-library/react";
import AlabamaAffordability from "@/pages/alabama-affordability";
import Index from "@/pages/index";

test("the initiative is a direct-link page, not a homepage link", () => {
  const { container } = render(<Index />);
  expect(
    container.querySelector('a[href="/alabama-affordability/"]')
  ).toBeNull();
});

test("shows all five issues and lets readers test the illustrative savings", () => {
  render(<AlabamaAffordability />);
  for (const issue of [
    "Healthcare",
    "Housing",
    "Childcare",
    "Transportation",
    "Higher education",
  ]) {
    expect(
      screen.getByRole("heading", { name: new RegExp(`^${issue} —`) })
    ).toBeInTheDocument();
  }
  const results = screen.getByRole("status", {
    name: "Household scenario results",
  });
  expect(results).toHaveTextContent("$18,600");
  expect(results).toHaveTextContent("23.3%");
  expect(results).toHaveTextContent("$24,800");
  fireEvent.change(screen.getByLabelText("Housing monthly savings"), {
    target: { value: "0" },
  });
  expect(results).toHaveTextContent("$14,400");
  fireEvent.change(screen.getByLabelText("Gross annual income"), {
    target: { value: "0" },
  });
  expect(results).toHaveTextContent("Not applicable");
  fireEvent.click(screen.getByRole("button", { name: "Reset example" }));
  expect(results).toHaveTextContent("$18,600");
});
