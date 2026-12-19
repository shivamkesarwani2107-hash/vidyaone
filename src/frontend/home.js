import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import useApiResource from "../api/useApiResource";

function Home() {
  const { data, loading, error, reload } = useApiResource("/site/home");

  if (loading) return <Loading message="Loading VidyaOne..." />;

  if (error) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center px-5 py-16">
        <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900">Homepage could not be loaded</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">{error}</p>
          <button onClick={reload} className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white">Try again</button>
        </div>
      </main>
    );
  }

  const page = data?.page || {};
  const courses = data?.featuredCourses || [];
  const benefits = page.benefits || [];

  return (
    <main className="overflow-hidden bg-white">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-sky-50 text-slate-900">
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-indigo-200/60 blur-3xl" />
          <div className="absolute -bottom-56 left-1/3 h-[30rem] w-[30rem] rounded-full bg-sky-200/50 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(79,70,229,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(79,70,229,.25) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.04fr_.96fr] lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex rounded-full border border-indigo-200 bg-white/80 px-4 py-2 text-xs font-bold tracking-[0.16em] text-indigo-700">
              {page.eyebrow || "VIDYAONE LEARNING"}
            </p>
            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              {page.title || "Prepare with purpose. Learn with clarity."}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              {page.description || "Explore exam-focused courses and plan your learning journey."}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/courses" className="inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-500 px-6 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-400">
                {page.primaryActionLabel || "Explore courses"} <span aria-hidden="true">→</span>
              </Link>
              <Link to="/about" className="inline-flex items-center justify-center rounded-xl border border-indigo-200 bg-white px-6 py-4 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50">
                {page.secondaryActionLabel || "Discover VidyaOne"}
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-indigo-100 pt-7 text-sm text-slate-600">
              <span>✓ Goal-focused learning</span>
              <span>✓ Organised study resources</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-300/50 to-cyan-200/40 blur-2xl" />
            <div className="relative rounded-[1.7rem] border border-white bg-white/70 p-3 shadow-xl backdrop-blur-xl sm:p-5">
              <div className="rounded-[1.25rem] bg-white p-5 text-slate-900 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Your learning space</p>
                    <h2 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">Plan. Prepare. Progress.</h2>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">🎓</div>
                </div>
                <div className="mt-7 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white">
                  <p className="text-xs font-semibold text-indigo-100">PREPARATION MINDSET</p>
                  <p className="mt-5 text-2xl font-extrabold leading-snug sm:text-3xl">Small steps today.<br />Stronger results tomorrow.</p>
                  <div className="mt-6 flex items-center gap-2">
                    <span className="h-1.5 flex-1 rounded-full bg-indigo-400" />
                    <span className="h-1.5 flex-1 rounded-full bg-cyan-300" />
                    <span className="h-1.5 flex-1 rounded-full bg-indigo-300/50" />
                    <span className="h-1.5 flex-1 rounded-full bg-slate-700" />
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <span className="text-xl">📖</span>
                    <p className="mt-3 text-sm font-bold text-slate-900">Structured lessons</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">Learn one concept at a time.</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <span className="text-xl">🧠</span>
                    <p className="mt-3 text-sm font-bold text-slate-900">Focused practice</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">Turn learning into confidence.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-600">CHOOSE YOUR DIRECTION</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Preparation built around your ambition.</h2>
              <p className="mt-4 leading-7 text-slate-600">Published courses from the VidyaOne database.</p>
            </div>
            <Link to="/courses" className="text-sm font-bold text-indigo-700 hover:text-indigo-900">View all courses →</Link>
          </div>

          {courses.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="font-bold text-slate-900">No courses published yet</p>
              <p className="mt-2 text-sm text-slate-500">Please check back soon.</p>
            </div>
          ) : (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {courses.map((course) => (
                <Link to={"/courses/" + course.slug} key={course._id || course.slug} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">🎓</div>
                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-indigo-600">{course.category}</p>
                  <h3 className="mt-2 text-lg font-extrabold text-slate-900">{course.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{course.tagline || course.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-indigo-50 px-4 py-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">Course fee</span>
                    <span className="text-lg font-extrabold text-indigo-900">
                      {Number(course.price) > 0 ? "₹" + Number(course.price).toLocaleString("en-IN") : "Fee to be announced"}
                    </span>
                  </div>
                  <p className="mt-6 text-sm font-bold text-indigo-700 group-hover:text-indigo-900">View course →</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div className="overflow-hidden rounded-3xl shadow-lg">
            <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=85" alt="Students learning together" className="h-72 w-full object-cover sm:h-96" />
          </div>
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-600">MEET YOUR AI STUDY PARTNER</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Every doubt deserves an explanation.</h2>
            <p className="mt-5 leading-8 text-slate-600">Ask questions about school, college subjects, homework, concepts and competitive exams. Learn in Hindi, Hinglish or English with simple step-by-step explanations.</p>
            <Link to="/ai-tutor" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700">Explore AI Tutor <span>→</span></Link>
            <p className="mt-3 text-xs text-slate-500">Sign in to start your personal AI learning conversation.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10">
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-600">THE VIDYAONE APPROACH</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{page.benefitsTitle || "More than lessons. A better way to prepare."}</h2>
            <p className="mt-5 max-w-xl leading-8 text-slate-600">{page.benefitsDescription || "Good preparation is built on clarity, consistency and the right support."}</p>
            <Link to="/about" className="mt-8 inline-flex rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700">Know our approach →</Link>
          </div>
          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={benefit.title || index} className="flex gap-5 rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl shadow-sm">{benefit.icon || "✦"}</div>
                <div>
                  <h3 className="font-extrabold text-slate-900">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-indigo-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="rounded-[2rem] bg-gradient-to-r from-indigo-700 via-indigo-700 to-slate-900 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
            <p className="text-xs font-extrabold tracking-[0.22em] text-indigo-200">YOUR NEXT CHAPTER STARTS HERE</p>
            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{page.closingTitle || "One focused decision can change your direction."}</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-indigo-100">{page.closingDescription || "Explore the available learning paths and take the first step towards your goal."}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/courses" className="rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-indigo-800 hover:bg-indigo-50">Explore courses</Link>
              <Link to="/join-now" className="rounded-xl border border-white/30 px-6 py-3.5 text-sm font-extrabold text-white hover:bg-white/10">Join VidyaOne</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
