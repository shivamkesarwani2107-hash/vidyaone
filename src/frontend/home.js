import { Link } from "react-router-dom";

const examCategories = [
  {
    number: "01",
    title: "Banking Exams",
    detail: "IBPS PO · SBI PO · Clerk · RBI",
    icon: "🏦",
    tone: "from-blue-50 to-indigo-50",
  },
  {
    number: "02",
    title: "UPSC Preparation",
    detail: "Prelims · Mains · Interview",
    icon: "🏛️",
    tone: "from-amber-50 to-orange-50",
  },
  {
    number: "03",
    title: "UPPSC Preparation",
    detail: "PCS · RO/ARO · Other exams",
    icon: "📜",
    tone: "from-emerald-50 to-teal-50",
  },
  {
    number: "04",
    title: "SSC & Other Exams",
    detail: "CGL · CHSL · MTS · GD",
    icon: "🎯",
    tone: "from-violet-50 to-fuchsia-50",
  },
];

const learningBenefits = [
  {
    icon: "👩‍🏫",
    title: "Learn from expert faculty",
    description:
      "Understand concepts with structured lessons and guidance from experienced educators.",
  },
  {
    icon: "📚",
    title: "Study material that makes sense",
    description:
      "Keep your preparation organised with focused notes, resources and revision support.",
  },
  {
    icon: "📈",
    title: "Track your preparation",
    description:
      "Build consistency with practice, assessments and a clear view of your learning journey.",
  },
];

function Home() {
  return (
    <main className="overflow-hidden bg-white">
      <section className="relative isolate bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-indigo-600/30 blur-3xl" />
          <div className="absolute -bottom-56 left-1/3 h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.28) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.28) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.04fr_.96fr] lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-300/25 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-indigo-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              YOUR GOALS. YOUR JOURNEY. OUR GUIDANCE.
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Make your next
              <span className="block bg-gradient-to-r from-indigo-300 via-sky-300 to-cyan-200 bg-clip-text text-transparent">
                big achievement
              </span>
              happen here.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Prepare with purpose. Learn with clarity. Move closer to your
              dream career with structured courses, expert guidance and
              resources designed around your goals.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-500 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-950/40 transition hover:-translate-y-0.5 hover:bg-indigo-400"
              >
                Explore courses <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Discover VidyaOne
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-7 text-sm text-slate-300">
              <span className="flex items-center gap-2"><span className="text-emerald-300">✓</span> Goal-focused learning</span>
              <span className="flex items-center gap-2"><span className="text-emerald-300">✓</span> Organised study resources</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-500/25 to-cyan-300/10 blur-2xl" />
            <div className="relative rounded-[1.7rem] border border-white/15 bg-white/[0.08] p-3 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-5">
              <div className="rounded-[1.25rem] bg-white p-5 text-slate-900 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Your learning space</p>
                    <h2 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">Plan. Prepare. Progress.</h2>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">🎓</div>
                </div>

                <div className="mt-7 rounded-2xl bg-slate-950 p-5 text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-indigo-200">PREPARATION MINDSET</span>
                    <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] font-bold text-emerald-200">STAY CONSISTENT</span>
                  </div>
                  <p className="mt-5 text-2xl font-extrabold leading-snug sm:text-3xl">
                    Small steps today.<br />Stronger results tomorrow.
                  </p>
                  <div className="mt-6 flex items-center gap-2">
                    <span className="h-1.5 flex-1 rounded-full bg-indigo-400" />
                    <span className="h-1.5 flex-1 rounded-full bg-cyan-300" />
                    <span className="h-1.5 flex-1 rounded-full bg-slate-700" />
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
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-indigo-100">
                <span>Learn at your pace</span>
                <span>Keep moving forward ↗</span>
              </div>
            </div>

            <div className="absolute -left-5 top-1/3 hidden rounded-2xl border border-white/15 bg-slate-900/90 px-4 py-3 text-sm font-semibold text-white shadow-xl sm:block">
              <span className="mr-2">✨</span> Your goals matter
            </div>
            <div className="absolute -right-4 bottom-16 hidden rounded-2xl border border-white/15 bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow-xl sm:block">
              <span className="mr-2">🚀</span> Start today
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 sm:grid-cols-4 sm:p-5">
            {[
              ["Focused", "exam preparation"],
              ["Clear", "learning pathways"],
              ["Quality", "study resources"],
              ["Steady", "progress mindset"],
            ].map(([label, caption]) => (
              <div key={label} className="px-2 py-2 text-center sm:border-r sm:border-white/10 last:border-0">
                <p className="text-lg font-extrabold text-white sm:text-xl">{label}</p>
                <p className="mt-1 text-xs text-slate-400">{caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-600">CHOOSE YOUR DIRECTION</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Preparation built around your ambition.</h2>
              <p className="mt-4 leading-7 text-slate-600">Find a learning path that matches the examination you are preparing for.</p>
            </div>
            <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:text-indigo-900">
              View all courses <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {examCategories.map((item) => (
              <Link
                to="/courses"
                key={item.number}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.tone} text-2xl`}>
                  {item.icon}
                </div>
                <div className="mt-7 flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                  <span className="text-sm text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-600">↗</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.detail}</p>
                <p className="mt-6 text-xs font-bold uppercase tracking-wider text-indigo-700">Explore path <span aria-hidden="true">→</span></p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10">
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-600">THE VIDYAONE APPROACH</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">More than lessons. A better way to prepare.</h2>
            <p className="mt-5 max-w-xl leading-8 text-slate-600">
              Good preparation is built on clarity, consistency and the right support. VidyaOne brings the important parts of learning together in one place.
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700">
              Know our approach <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="space-y-4">
            {learningBenefits.map((benefit, index) => (
              <div key={benefit.title} className="flex gap-5 rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl shadow-sm">{benefit.icon}</div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-extrabold text-slate-900">{benefit.title}</h3>
                    <span className="text-[10px] font-bold tracking-widest text-indigo-400">0{index + 1}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-indigo-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-700 via-indigo-700 to-slate-900 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
            <p className="text-xs font-extrabold tracking-[0.22em] text-indigo-200">YOUR NEXT CHAPTER STARTS HERE</p>
            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">One focused decision can change your direction.</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-indigo-100">Explore the available learning paths and take the first step towards your goal.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/courses" className="rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-indigo-800 transition hover:bg-indigo-50">Explore courses</Link>
              <Link to="/join-now" className="rounded-xl border border-white/30 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-white/10">Join VidyaOne</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
