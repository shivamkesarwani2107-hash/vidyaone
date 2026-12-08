
function Results() {
  const achievements = [
    ["Student Progress", "Focused learning and regular assessments"],
    ["Exam Preparation", "Structured preparation programmes"],
    ["Learning Support", "Guidance throughout the learning journey"],
  ];

  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <p className="text-indigo-600 font-semibold text-sm">OUR ACHIEVEMENTS</p>
      <h1 className="text-4xl font-bold text-slate-900 mt-3">Student Results</h1>
      <p className="text-slate-600 mt-4">
        We value every milestone in a student's learning journey.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {achievements.map(([title, description]) => (
          <div key={title} className="bg-slate-50 border border-slate-200 rounded-xl p-7">
            <div className="text-3xl">🏆</div>
            <h2 className="font-bold text-xl text-slate-900 mt-5">{title}</h2>
            <p className="text-slate-600 text-sm leading-6 mt-3">{description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Results;
