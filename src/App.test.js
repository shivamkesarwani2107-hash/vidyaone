import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import Courses from "./frontend/Courses";
import CourseDetails from "./frontend/CourseDetails";

const sampleCourse = {
  _id: "64a000000000000000000001",
  slug: "banking",
  title: "Banking Exams Preparation",
  category: "Banking",
  tagline: "Prepare for your banking career.",
  description: "A structured course for banking examinations.",
  duration: "12 Months",
  level: "Beginner to Advanced",
  mode: "Online",
  price: null,
  highlights: ["Quantitative Aptitude", "Reasoning Ability"],
  subjects: [
    {
      name: "Quantitative Aptitude",
      topics: ["Percentage", "Profit and Loss"],
    },
  ],
  examPattern: [],
  faqs: [],
};

function mockFetch(handler) {
  global.fetch = jest.fn((url) => {
    const response = handler(String(url));

    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve(response),
    });
  });
}

beforeEach(() => {
  mockFetch((url) => {
    if (url.includes("/site/home")) {
      return {
        success: true,
        page: {
          eyebrow: "YOUR GOALS",
          title: "Make your next big achievement happen here.",
          description: "Prepare with purpose.",
          primaryActionLabel: "Explore courses",
          secondaryActionLabel: "About VidyaOne",
          benefitsTitle: "A better way to prepare.",
          benefitsDescription: "Build a steady learning routine.",
          benefits: [],
          closingTitle: "Your next chapter starts here.",
          closingDescription: "Explore courses.",
        },
        featuredCourses: [sampleCourse],
      };
    }

    if (url.includes("/courses/banking")) {
      return { success: true, course: sampleCourse };
    }

    if (url.includes("/courses")) {
      return {
        success: true,
        courses: [sampleCourse],
        pagination: { totalCourses: 1, totalPages: 1 },
      };
    }

    return { success: true };
  });
});

afterEach(() => {
  cleanup();
  jest.clearAllMocks();
});

test("renders the VidyaOne homepage using API content", async () => {
  render(<App />);

  expect(
    await screen.findByRole("heading", {
      name: /make your next big achievement happen here\./i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getAllByRole("link", { name: /explore courses/i }).length
  ).toBeGreaterThan(0);
});

test("renders the course catalogue using API data", async () => {
  render(
    <MemoryRouter>
      <Courses />
    </MemoryRouter>
  );

  expect(
    await screen.findByRole("heading", {
      name: /banking exams preparation/i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getByText(/1 course available/i)
  ).toBeInTheDocument();
});

test("renders course details and syllabus using API data", async () => {
  render(
    <MemoryRouter initialEntries={["/courses/banking"]}>
      <Routes>
        <Route path="/courses/:slug" element={<CourseDetails />} />
      </Routes>
    </MemoryRouter>
  );

  expect(
    await screen.findByRole("heading", {
      name: /banking exams preparation/i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("heading", { name: /syllabus & subjects/i })
  ).toBeInTheDocument();

  expect(
    screen.getAllByText("Quantitative Aptitude").length
  ).toBeGreaterThan(0);
});
