import { useState } from "react";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import useApiResource from "../api/useApiResource";

function Courses() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const query = "/courses?page=1&limit=50" + (search ? "&search=" + encodeURIComponent(search) : "");
  const { data, loading, error, reload } = useApiResource(query);

  const courses = data?.courses || [];
  const total = data?.pagination?.totalCourses ?? courses.length;

  const handleSearch = (event) => {
    event.preventDefault();
    setSearch(searchInput.trim());
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
          <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-300">EXPLORE YOUR FUTURE</p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            Find the Right Course
            <span className="block text-indigo-300">Build Your Dream Career</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-300">Explore preparation programmes published by the VidyaOne team.</p>
          <form onSubmit={handleSearch} className="mt-8 flex max-w-xl items-center rounded-xl bg-white p-2">
            <span className="px-3 text-xl text-slate-400" aria-hidden="true">⌕</span>
            <input
              type="search"
              aria-label="Search courses or exam categories"
              placeholder="Search courses or exam categories..."
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              className="w-full min-w-0 px-2 py-2 text-slate-900 outline-none"
            />
            <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700">Search</button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold text-indigo-600">OUR PROGRAMMES</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-950">Popular Courses</h2>
            <p className="mt-2 text-slate-500">Choose a programme that matches your career goal.</p>
          </div>
          {!loading && !error && <p className="text-sm text-slate-500">{total} {total === 1 ? "course" : "courses"} available</p>}
        </div>

        {loading ? (
          <Loading message="Loading courses from VidyaOne..." />
        ) : error ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <h3 className="text-xl font-bold text-slate-900">Courses could not be loaded</h3>
            <p className="mt-3 text-sm text-slate-600">{error}</p>
            <button onClick={reload} className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-bold text-white">Try again</button>
          </div>
        ) : courses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
            <div className="text-5xl">📚</div>
            <h3 className="mt-4 text-xl font-bold text-slate-800">{search ? "No matching courses found" : "No courses published yet"}</h3>
            <p className="mt-2 text-slate-500">{search ? "Try another course name." : "Please check back soon."}</p>
            {search && <button onClick={() => { setSearch(""); setSearchInput(""); }} className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Clear search</button>}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <article key={course._id || course.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-7 text-white">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">🎓</div>
                    <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs">{course.category}</span>
                  </div>
                  <h3 className="mt-7 text-2xl font-extrabold text-white">{course.title}</h3>
                  <p className="mt-2 text-sm text-indigo-100">{course.tagline}</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-7 text-slate-600">{course.description}</p>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-400">Duration</p><p className="mt-1 text-sm font-semibold text-slate-800">{course.duration || "To be announced"}</p></div>
                    <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-400">Learning mode</p><p className="mt-1 text-sm font-semibold text-slate-800">{course.mode || "To be announced"}</p></div>
                    <div className="col-span-2 rounded-lg bg-indigo-50 p-3">
                      <p className="text-xs text-indigo-500">Course fee</p>
                      <p className="mt-1 text-lg font-extrabold text-indigo-900">
                        {Number(course.price) > 0 ? "₹" + Number(course.price).toLocaleString("en-IN") : "Fee to be announced"}
                      </p>
                    </div>
                  </div>
                  {course.highlights?.length > 0 && (
                    <div className="mt-6">
                      <p className="text-sm font-semibold text-slate-800">What you'll learn</p>
                      <ul className="mt-3 space-y-2">
                        {course.highlights.slice(0, 3).map((highlight, index) => <li key={index} className="flex items-start gap-2 text-sm text-slate-600"><span className="text-emerald-600">✓</span><span>{highlight}</span></li>)}
                      </ul>
                    </div>
                  )}
                  <Link to={"/courses/" + course.slug} className="mt-7 block rounded-xl bg-indigo-600 py-3 text-center font-bold text-white transition hover:bg-indigo-700">View Course Details</Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Courses;
