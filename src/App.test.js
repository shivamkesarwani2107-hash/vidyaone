import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the VidyaOne homepage and primary course actions", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", {
      name: /make your next big achievement happen here\./i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getAllByRole("link", { name: /explore courses/i }).length
  ).toBeGreaterThan(0);
});
