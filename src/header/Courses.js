
const courses = [
  {
    title: "UPSC Foundation",
    duration: "12 Months",
    description: "Build a strong foundation for civil services preparation.",
  },
  {
    title: "SSC Preparation",
    duration: "8 Months",
    description: "Prepare for SSC examinations with structured lessons.",
  },
  {
    title: "Banking Preparation",
    duration: "6 Months",
    description: "Prepare for banking exams with regular practice.",
  },
];

function Courses() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <p className="text-indigo-600 font-semibold text-sm">OUR COURSES</p>
      <h1 className="text-4xl font-bold text-slate-900 mt-3">Explore Courses</h1>
      <p className="text-slate-600 mt-4">
        Choose a learning programme that matches your goals.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {courses.map((course) => (
          <div key={course.title} className="border border-slate-200 rounded-xl p-7">
            <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center text-2xl">
              📘
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-5">
              {course.title}
            </h2>
            <p className="text-sm text-indigo-600 font-medium mt-2">
              Duration: {course.duration}
            </p>
            <p className="text-slate-600 text-sm leading-6 mt-4">
              {course.description}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Courses;
