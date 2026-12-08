
const faculty = [
  { name: "Faculty Member 1", subject: "General Studies" },
  { name: "Faculty Member 2", subject: "Quantitative Aptitude" },
  { name: "Faculty Member 3", subject: "Reasoning & English" },
];

function Faculty() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <p className="text-indigo-600 font-semibold text-sm">OUR TEAM</p>
      <h1 className="text-4xl font-bold text-slate-900 mt-3">Meet Our Faculty</h1>
      <p className="text-slate-600 mt-4">
        Guidance and support from dedicated educators.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {faculty.map((person) => (
          <div key={person.name} className="border border-slate-200 rounded-xl p-8 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-3xl">
              👨‍🏫
            </div>
            <h2 className="font-bold text-lg text-slate-900 mt-5">
              {person.name}
            </h2>
            <p className="text-indigo-600 text-sm mt-2">{person.subject}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Faculty;
