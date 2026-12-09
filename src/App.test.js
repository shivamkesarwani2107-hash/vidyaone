import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the VidyaOne homepage and primary course action", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", {
      name: /make your next big achievement happen here\./i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("link", { name: /explore courses/i })
  ).toBeInTheDocument();
});
