
import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <section className="bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">

          <div>
            <p className="text-indigo-600 font-semibold text-sm mb-4">
              WELCOME TO VIDYAONE
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              Learn Today.
              <span className="block text-indigo-600">
                Lead Tomorrow.
              </span>
            </h1>

            <p className="text-slate-600 leading-7 mt-6 max-w-lg">
              Build your knowledge, improve your skills and prepare for
              your goals with expert guidance and quality education.
            </p>

            <div className="flex gap-4 mt-8">
              <Link
                to="/courses"
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700"
              >
                Explore Courses
              </Link>

              <Link
                to="/about"
                className="border border-slate-300 text-slate-700 px-6 py-3 rounded-lg font-semibold hover:bg-white"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-2xl p-10 min-h-72 flex items-center justify-center">
            <div className="text-center">
              <div className="text-7xl mb-5">🎓</div>
              <h2 className="text-2xl font-bold text-slate-900">
                Your Learning Journey
              </h2>
              <p className="text-slate-600 mt-2">
                Learn • Practice • Achieve
              </p>
            </div>
          </div>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-indigo-600 font-semibold text-sm">WHY VIDYAONE</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-3">
            A Better Way to Learn
          </h2>
          <p className="text-slate-600 mt-4 leading-7">
            Get the right guidance, structured learning resources and
            regular practice to move closer to your goals.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {[
            ["Expert Faculty", "Learn from experienced and dedicated teachers."],
            ["Quality Study Material", "Access organised notes and learning resources."],
            ["Regular Assessments", "Track your progress through regular tests."],
          ].map(([title, description]) => (
            <div key={title} className="border border-slate-200 rounded-xl p-7">
              <h3 className="font-bold text-lg text-slate-900">{title}</h3>
              <p className="text-slate-600 text-sm leading-6 mt-3">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">Ready to Start Learning?</h2>
          <p className="text-slate-300 mt-3">
            Find the right course and take your next step with VidyaOne.
          </p>
          <Link
            to="/join-now"
            className="inline-block mt-7 bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-semibold"
          >
            Join VidyaOne
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
