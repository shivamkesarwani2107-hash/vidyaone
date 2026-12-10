import Loading from "../components/Loading";
import useApiResource from "../api/useApiResource";

function Faculty() {
  const { data, loading, error, reload } = useApiResource("/faculty");

  if (loading) return <Loading message="Loading faculty profiles..." />;

  if (error) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-5 py-16">
        <div className="max-w-lg rounded-2xl border bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900">Faculty information unavailable</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">{error}</p>
          <button onClick={reload} className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white">Try again</button>
        </div>
      </main>
    );
  }

  const faculty = data?.faculty || [];

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-slate-950 px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl lg:px-2">
          <p className="text-xs font-extrabold tracking-[0.22em] text-indigo-300">OUR EDUCATORS</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Meet Our Faculty</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">Meet the educators and subject mentors whose profiles have been published by the VidyaOne team.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        {faculty.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
            <div className="text-5xl">👩‍🏫</div>
            <h2 className="mt-5 text-xl font-extrabold text-slate-900">Faculty profiles are being updated</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">Published educator profiles will appear here when the institute adds them to the database.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {faculty.map((person) => (
              <article key={person._id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                {person.photoUrl ? (
                  <img src={person.photoUrl} alt={person.name} className="h-60 w-full object-cover" />
                ) : (
                  <div className="flex h-60 items-center justify-center bg-indigo-50 text-6xl">👨‍🏫</div>
                )}
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">{person.designation || "Faculty"}</p>
                  <h2 className="mt-2 text-xl font-extrabold text-slate-950">{person.name}</h2>
                  {person.subjects?.length > 0 && <p className="mt-2 text-sm font-semibold text-indigo-700">{person.subjects.join(" · ")}</p>}
                  {person.qualification && <p className="mt-2 text-sm text-slate-500">{person.qualification}</p>}
                  {person.experienceYears !== null && person.experienceYears !== undefined && <p className="mt-2 text-xs text-slate-400">{person.experienceYears} years of experience</p>}
                  {person.bio && <p className="mt-4 text-sm leading-7 text-slate-600">{person.bio}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Faculty;
