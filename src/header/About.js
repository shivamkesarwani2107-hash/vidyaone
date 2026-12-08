
function About() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <p className="text-indigo-600 font-semibold text-sm">ABOUT US</p>
      <h1 className="text-4xl font-bold text-slate-900 mt-3">About VidyaOne</h1>

      <div className="grid md:grid-cols-2 gap-12 mt-10 items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Education for a Better Future
          </h2>
          <p className="text-slate-600 leading-8 mt-5">
            VidyaOne is designed to make learning organised, accessible
            and meaningful. Our goal is to provide students with quality
            education, helpful resources and the guidance they need.
          </p>
          <p className="text-slate-600 leading-8 mt-4">
            We believe that consistent learning and the right support
            can help every student make progress.
          </p>
        </div>

        <div className="bg-slate-50 rounded-2xl p-12 text-center">
          <div className="text-7xl">📚</div>
          <h3 className="text-xl font-bold text-slate-900 mt-5">
            Learn with Confidence
          </h3>
          <p className="text-slate-600 mt-2">
            A focused approach to better learning.
          </p>
        </div>
      </div>
    </main>
  );
}

export default About;
