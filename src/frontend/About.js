import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import useApiResource from "../api/useApiResource";

function About() {
  const { data, loading, error, reload } = useApiResource("/site/about");

  if (loading) return <Loading message="Loading about VidyaOne..." />;

  if (error) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-5 py-16">
        <div className="max-w-lg rounded-2xl border bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900">About page unavailable</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">{error}</p>
          <button onClick={reload} className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white">Try again</button>
        </div>
      </main>
    );
  }

  const page = data?.page || {};
  const values = page.values || [];
  const steps = page.steps || [];
  const paragraphs = page.missionParagraphs || [];

  return (
    <main className="overflow-hidden bg-white">
      <section className="relative isolate bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-32 -top-40 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
          <div className="absolute -bottom-48 left-1/4 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-10 lg:py-24">
          <div>
            <p className="text-xs font-extrabold tracking-[0.22em] text-indigo-300">{page.eyebrow || "ABOUT VIDYAONE"}</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">{page.title || "About VidyaOne"}</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{page.description}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/courses" className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-6 py-4 text-sm font-bold text-white hover:bg-indigo-400">Explore courses →</Link>
              <Link to="/contact" className="inline-flex items-center justify-center rounded-xl border border-white/20 px-6 py-4 text-sm font-bold text-white hover:bg-white/10">Get in touch</Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-200">The VidyaOne approach</p>
            <h2 className="mt-2 text-2xl font-extrabold text-white">Learn. Practice. Achieve.</h2>
            <div className="mt-7 space-y-3">
              {steps.map((step, index) => (
                <div key={step.title || index} className="flex gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-extrabold text-indigo-200">{step.number || String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-bold text-white">{step.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-600">WHY VIDYAONE</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{page.missionTitle}</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600">
            {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-600">OUR VALUES</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{page.valuesTitle}</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <article key={value.title || index} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-2xl font-bold text-indigo-700">{value.icon || "✦"}</span>
                <h3 className="mt-6 text-lg font-extrabold text-slate-950">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-600">HOW IT WORKS</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{page.stepsTitle}</h2>
          </div>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <article key={step.title || index} className="flex gap-5 rounded-2xl border border-slate-200 p-5 sm:p-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">{step.icon || "✦"}</span>
                <div>
                  <p className="text-xs font-extrabold tracking-widest text-indigo-600">{step.number}</p>
                  <h3 className="mt-1 text-lg font-extrabold text-slate-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-r from-indigo-700 via-indigo-700 to-slate-950 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Ready to take the first step?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-indigo-100">Explore the available courses and find a preparation path that works for you.</p>
          <Link to="/courses" className="mt-8 inline-flex rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-indigo-800 hover:bg-indigo-50">Browse courses →</Link>
        </div>
      </section>
    </main>
  );
}

export default About;
