
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchCourses = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/courses`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to fetch courses");
      }

      setCourses(data.courses || []);
    } catch (error) {
      console.error("Fetch Courses Error:", error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) => {
    const searchText = search.toLowerCase();

    return (
      course.title?.toLowerCase().includes(searchText) ||
      course.category?.toLowerCase().includes(searchText) ||
      course.description?.toLowerCase().includes(searchText)
    );
  });

  return (
    <main className="bg-slate-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16 md:py-24">

          <p className="text-indigo-400 font-semibold text-sm tracking-widest">
            EXPLORE YOUR FUTURE
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 leading-tight">
            Find the Right Course
            <span className="block text-indigo-400">
              Build Your Dream Career
            </span>
          </h1>

          <p className="text-slate-300 mt-5 max-w-2xl leading-7">
            Explore structured preparation programmes for banking,
            UPSC, UPPSC, SSC and other government examinations.
          </p>

          <div className="mt-8 max-w-xl">
            <div className="flex items-center bg-white rounded-xl p-2">
              <span className="text-slate-400 px-3">⌕</span>

              <input
                type="text"
                placeholder="Search your course..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full min-w-0 text-slate-800 outline-none px-2 py-2"
              />

              <button
                type="button"
                onClick={() => setSearch("")}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold"
              >
                Clear
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Course Listing */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-16">

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-10">
          <div>
            <p className="text-indigo-600 font-semibold text-sm">
              OUR PROGRAMMES
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-2">
              Popular Courses
            </h2>

            <p className="text-slate-500 mt-2">
              Choose a programme that matches your career goal.
            </p>
          </div>

          {!loading && (
            <p className="text-sm text-slate-500">
              {filteredCourses.length} courses available
            </p>
          )}
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl border p-6 animate-pulse"
              >
                <div className="h-12 w-12 bg-slate-200 rounded-xl" />
                <div className="h-5 bg-slate-200 rounded mt-6 w-3/4" />
                <div className="h-4 bg-slate-200 rounded mt-4 w-full" />
                <div className="h-4 bg-slate-200 rounded mt-2 w-2/3" />
                <div className="h-10 bg-slate-200 rounded mt-7" />
              </div>
            ))}
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="bg-white border rounded-2xl py-16 px-5 text-center">
            <div className="text-5xl">📚</div>

            <h3 className="text-xl font-bold text-slate-800 mt-4">
              No Courses Found
            </h3>

            <p className="text-slate-500 mt-2">
              Try searching with another course name.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredCourses.map((course) => (
              <div
                key={course.slug}
                className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col"
              >

                <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-7 text-white">
                  <div className="flex justify-between items-start gap-3">

                    <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-2xl">
                      🎓
                    </div>

                    <span className="bg-white/15 text-white text-xs px-3 py-1.5 rounded-full">
                      {course.category}
                    </span>

                  </div>

                  <h3 className="text-2xl font-bold mt-7">
                    {course.title}
                  </h3>

                  <p className="text-indigo-100 text-sm mt-2">
                    {course.tagline}
                  </p>
                </div>

                <div className="p-6 flex flex-col flex-grow">

                  <p className="text-slate-600 text-sm leading-7">
                    {course.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mt-6">

                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-400">
                        Duration
                      </p>

                      <p className="text-sm font-semibold text-slate-800 mt-1">
                        {course.duration}
                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-400">
                        Learning Mode
                      </p>

                      <p className="text-sm font-semibold text-slate-800 mt-1">
                        {course.mode}
                      </p>
                    </div>

                  </div>

                  <div className="mt-6">
                    <p className="text-sm font-semibold text-slate-800">
                      What you'll learn
                    </p>

                    <ul className="mt-3 space-y-2">
                      {(course.highlights || [])
                        .slice(0, 3)
                        .map((highlight, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-sm text-slate-600"
                          >
                            <span className="text-green-600">✓</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                    </ul>
                  </div>

                  <Link
                    to={`/courses/${course.slug}`}
                    className="mt-7 block text-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition"
                  >
                    View Course Details
                  </Link>

                </div>
              </div>
            ))}

          </div>
        )}

      </section>

      {/* CTA */}
      <section className="bg-indigo-50 py-14">
        <div className="max-w-5xl mx-auto px-5 text-center">

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Your Government Job Preparation Starts Here
          </h2>

          <p className="text-slate-600 mt-4">
            Explore a course and take your first step towards your goal.
          </p>

        </div>
      </section>

    </main>
  );
}

export default Courses;
