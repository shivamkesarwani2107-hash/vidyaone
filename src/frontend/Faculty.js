import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import useApiResource from "../api/useApiResource";

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "VO";
}

function FacultyAvatar({ person }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasPhoto = Boolean(person.photoUrl) && !imageFailed;

  return (
    <div className="relative h-64 overflow-hidden bg-gradient-to-br from-indigo-100 via-slate-100 to-cyan-50">
      {hasPhoto ? (
        <img
          src={person.photoUrl}
          alt={person.name ? person.name + " - VidyaOne faculty" : "VidyaOne faculty"}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/80 bg-white text-3xl font-extrabold tracking-wide text-indigo-700 shadow-xl">
            {getInitials(person.name)}
          </div>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/25 to-transparent" />
      {person.experienceYears !== null && person.experienceYears !== undefined && Number(person.experienceYears) > 0 && (
        <span className="absolute bottom-4 left-5 rounded-full border border-white/50 bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-sm backdrop-blur">
          {person.experienceYears}+ years experience
        </span>
      )}
    </div>
  );
}

function FacultyCard({ person }) {
  const subjects = Array.isArray(person.subjects) ? person.subjects.filter(Boolean) : [];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/10">
      <FacultyAvatar person={person} />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-600">
          {person.designation || "Faculty Member"}
        </p>
        <h2 className="mt-2 text-xl font-extrabold tracking-tight text-slate-950">
          {person.name}
        </h2>

        {person.qualification && (
          <p className="mt-2 text-sm font-medium leading-6 text-slate-500">
            {person.qualification}
          </p>
        )}

        {subjects.length > 0 && (
          <div className="mt-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
              Subject expertise
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {subjects.slice(0, 4).map((subject) => (
                <span
                  key={subject}
                  className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700"
                >
                  {subject}
                </span>
              ))}
              {subjects.length > 4 && (
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-500">
                  +{subjects.length - 4} more
                </span>
              )}
            </div>
          </div>
        )}

        {person.bio && (
          <p className="mt-5 line-clamp-4 text-sm leading-7 text-slate-600">
            {person.bio}
          </p>
        )}

        <div className="mt-auto pt-6">
          <div className="border-t border-slate-100 pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-indigo-700 transition group-hover:gap-3 hover:text-indigo-900"
            >
              Enquire about classes <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function Faculty() {
  const { data, loading, error, reload } = useApiResource("/faculty");
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All subjects");

  const faculty = useMemo(() => data?.faculty || [], [data?.faculty]);

  const subjects = useMemo(() => {
    const allSubjects = faculty.flatMap((person) =>
      Array.isArray(person.subjects) ? person.subjects : []
    );
    return ["All subjects", ...Array.from(new Set(allSubjects.filter(Boolean))).sort((a, b) => a.localeCompare(b))];
  }, [faculty]);

  const experiencedCount = faculty.filter(
    (person) => Number(person.experienceYears) > 0
  ).length;

  const filteredFaculty = useMemo(() => {
    const query = search.trim().toLowerCase();

    return faculty.filter((person) => {
      const personSubjects = Array.isArray(person.subjects) ? person.subjects : [];
      const matchesSubject =
        selectedSubject === "All subjects" || personSubjects.includes(selectedSubject);

      const searchableText = [
        person.name,
        person.designation,
        person.qualification,
        person.bio,
        ...personSubjects,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesSubject && (!query || searchableText.includes(query));
    });
  }, [faculty, search, selectedSubject]);

  if (loading) return <Loading message="Loading VidyaOne faculty..." />;

  if (error) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-5 py-16">
        <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-2xl">!</div>
          <h1 className="mt-5 text-2xl font-extrabold text-slate-950">Faculty information unavailable</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">{error}</p>
          <button
            onClick={reload}
            className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-indigo-600/25 blur-3xl" />
          <div className="absolute -bottom-56 left-1/4 h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="inline-flex rounded-full border border-indigo-300/25 bg-white/5 px-4 py-2 text-xs font-extrabold tracking-[0.2em] text-indigo-200">
              THE PEOPLE BEHIND YOUR PROGRESS
            </p>
            <h1 className="mt-7 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Learn from mentors.
              <span className="mt-2 block bg-gradient-to-r from-indigo-300 to-cyan-200 bg-clip-text text-transparent">
                Move towards your goal.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Get to know the educators and subject mentors featured by VidyaOne.
              Explore their areas of expertise and find the guidance that fits your preparation.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#faculty-list"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-6 py-4 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-400"
              >
                Explore faculty <span className="ml-2" aria-hidden="true">↓</span>
              </a>
              <Link
                to="/courses"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore courses
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 to-cyan-300/10 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-200">VidyaOne educators</p>
                  <h2 className="mt-2 text-2xl font-extrabold text-white">Knowledge with direction.</h2>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl">🎓</div>
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-300">
                Explore published mentor profiles, their qualifications and the subjects they teach.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <p className="text-3xl font-extrabold text-white" aria-label="Published faculty count">{faculty.length}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-400">Published educators</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <p className="text-3xl font-extrabold text-white">{subjects.length - 1}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-400">Subject areas</p>
                </div>
                <div className="col-span-2 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-2xl font-extrabold text-white">{experiencedCount}</p>
                      <p className="mt-1 text-xs font-semibold text-slate-400">Profiles with experience details</p>
                    </div>
                    <span className="text-3xl" aria-hidden="true">✦</span>
                  </div>
                </div>
              </div>
              <p className="mt-5 text-xs leading-5 text-slate-400">
                Counts are based on faculty profiles currently published in the VidyaOne database.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faculty-list" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-600">MEET THE EDUCATORS</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Our faculty
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Find educators by name, qualification or the subjects they specialise in.
            </p>
          </div>

          {faculty.length > 0 && (
            <p className="text-sm font-semibold text-slate-500">
              Showing <span className="text-slate-950">{filteredFaculty.length}</span> of{" "}
              <span className="text-slate-950">{faculty.length}</span> educators
            </p>
          )}
        </div>

        {faculty.length > 0 && (
          <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_230px] sm:p-5">
            <label className="relative block">
              <span className="sr-only">Search faculty</span>
              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-lg text-slate-400">⌕</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, subject or qualification..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
              />
            </label>
            <label className="block">
              <span className="sr-only">Filter by subject</span>
              <select
                value={selectedSubject}
                onChange={(event) => setSelectedSubject(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
              >
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </label>
          </div>
        )}

        {faculty.length === 0 ? (
          <div className="mt-10 overflow-hidden rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center sm:px-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-4xl">👩‍🏫</div>
            <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-indigo-600">Profiles coming soon</p>
            <h3 className="mt-3 text-2xl font-extrabold text-slate-950">Our faculty profiles are being prepared.</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
              Faculty profiles will appear here once they are added and published by the VidyaOne team.
              In the meantime, explore the available courses or send us your enquiry.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/courses" className="rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700">
                Browse courses
              </Link>
              <Link to="/contact" className="rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50">
                Contact VidyaOne
              </Link>
            </div>
          </div>
        ) : filteredFaculty.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
            <div className="text-4xl">⌕</div>
            <h3 className="mt-4 text-lg font-extrabold text-slate-900">No matching faculty found</h3>
            <p className="mt-2 text-sm text-slate-500">Try a different name or subject.</p>
            <button
              onClick={() => { setSearch(""); setSelectedSubject("All subjects"); }}
              className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredFaculty.map((person) => (
              <FacultyCard key={person._id} person={person} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-700 via-indigo-700 to-slate-950 px-6 py-10 text-white shadow-xl sm:px-12 sm:py-14">
            <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
              <p className="text-xs font-extrabold tracking-[0.22em] text-indigo-200">START YOUR LEARNING JOURNEY</p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                The right guidance starts with the right course.
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-indigo-100">
                Explore VidyaOne programmes or get in touch with our team for help choosing a learning path.
              </p>
              <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <Link to="/courses" className="rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-indigo-800 transition hover:bg-indigo-50">
                  Explore courses
                </Link>
                <Link to="/contact" className="rounded-xl border border-white/30 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-white/10">
                  Talk to our team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Faculty;
