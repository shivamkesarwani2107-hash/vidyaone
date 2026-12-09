import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the VidyaOne home page", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: /learn today\. lead tomorrow\./i })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("link", { name: /explore courses/i })
  ).toBeInTheDocument();
});
