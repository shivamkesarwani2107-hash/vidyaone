import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import useApiResource from "../api/useApiResource";

function Results() {
  const { data, loading, error, reload } = useApiResource("/results");

  if (loading) return <Loading message="Loading student results..." />;

  if (error) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-5 py-16">
        <div className="max-w-lg rounded-2xl border bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900">Results are unavailable</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">{error}</p>
          <button onClick={reload} className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white">Try again</button>
        </div>
      </main>
    );
  }

  const results = data?.results || [];

  return (
    <main className="overflow-hidden bg-white">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <p className="text-xs font-extrabold tracking-[0.22em] text-indigo-300">RESULTS & STUDENT ACHIEVEMENTS</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Every achievement begins with
              <span className="block bg-gradient-to-r from-indigo-300 to-cyan-200 bg-clip-text text-transparent">consistent progress.</span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-slate-300">Student achievements are loaded from verified VidyaOne records and displayed only with publication consent.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-extrabold tracking-[0.18em] text-indigo-600">STUDENT ACHIEVEMENTS</p>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-3xl">Verified results board</h2>
          </div>
          <p className="text-sm text-slate-500">{results.length} published {results.length === 1 ? "result" : "results"}</p>
        </div>

        {results.length === 0 ? (
          <div className="mt-8 rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 px-5 py-14 text-center sm:px-10">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">🏆</span>
            <h3 className="mt-5 text-lg font-extrabold text-slate-900">No verified student results published yet</h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">Results will appear after verification and student consent. No invented ranks, selections or success-rate statistics are displayed.</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((result) => (
              <article key={result._id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {result.photoUrl ? <img src={result.photoUrl} alt={result.studentName} className="h-48 w-full object-cover" /> : <div className="flex h-40 items-center justify-center bg-indigo-50 text-5xl">🎓</div>}
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">{result.examName} · {result.resultYear}</p>
                  <h3 className="mt-2 text-xl font-extrabold text-slate-950">{result.studentName}</h3>
                  <p className="mt-2 font-semibold text-emerald-700">{result.achievement}</p>
                  {result.rankOrScore && <p className="mt-2 text-sm text-slate-600">{result.rankOrScore}</p>}
                  {result.story && <p className="mt-4 text-sm leading-7 text-slate-600">{result.story}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.18em] text-indigo-600">YOUR PREPARATION JOURNEY</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-950">Start building your own progress story.</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">Explore available preparation paths and find the course that matches your goal.</p>
          </div>
          <Link to="/courses" className="inline-flex shrink-0 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-indigo-700">Explore courses →</Link>
        </div>
      </section>
    </main>
  );
}

export default Results;
