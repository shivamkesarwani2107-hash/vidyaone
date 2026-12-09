import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import Courses from "./frontend/Courses";
import CourseDetails from "./frontend/CourseDetails";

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

test("renders the local course catalogue without a backend API", () => {
  render(
    <MemoryRouter>
      <Courses />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: /banking exams preparation/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /upsc civil services preparation/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/5 courses available/i)).toBeInTheDocument();
});

test("renders syllabus and course details from the local course data", () => {
  render(
    <MemoryRouter initialEntries={["/courses/banking"]}>
      <Routes>
        <Route path="/courses/:slug" element={<CourseDetails />} />
      </Routes>
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: /banking exams preparation/i })
  ).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /syllabus & subjects/i })).toBeInTheDocument();
  expect(screen.getByText("Quantitative Aptitude")).toBeInTheDocument();
});
