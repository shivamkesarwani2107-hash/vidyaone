
import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="bg-gradient-to-r from-blue-700 to-indigo-600 p-6 text-white">
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
          {course.category || "Government Exams"}
        </span>

        <h2 className="mt-4 text-2xl font-bold">
          {course.title}
        </h2>

        <p className="mt-2 text-sm text-blue-100">
          {course.tagline || course.description}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-5 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-gray-50 p-3">
            <p className="text-xs text-gray-500">Duration</p>
            <p className="mt-1 font-semibold text-gray-800">
              {course.duration || "As per batch"}
            </p>
          </div>

          <div className="rounded-lg bg-gray-50 p-3">
            <p className="text-xs text-gray-500">Level</p>
            <p className="mt-1 font-semibold text-gray-800">
              {course.level || "All Levels"}
            </p>
          </div>
        </div>

        {course.highlights?.length > 0 && (
          <ul className="mb-6 space-y-2">
            {course.highlights.slice(0, 3).map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-gray-600"
              >
                <span className="font-bold text-green-600">✓</span>
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto">
          <Link
            to={`/courses/${course.slug}`}
            className="block w-full rounded-xl bg-blue-700 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-800"
          >
            Explore Course →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
