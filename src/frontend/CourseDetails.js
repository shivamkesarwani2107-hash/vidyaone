import { Link, useParams } from "react-router-dom";
import Loading from "../components/Loading";
import useApiResource from "../api/useApiResource";

function CourseDetails() {
  const { slug } = useParams();
  const { data, loading, error, reload } = useApiResource("/courses/" + encodeURIComponent(slug || ""));
  const course = data?.course;
  const coursePrice = Number(course?.price);
  const hasCourseFee = Number.isFinite(coursePrice) && coursePrice > 0;

  if (loading) return <Loading message="Loading course details..." />;

  if (error || !course) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-5">
        <div className="text-center">
          <div className="text-6xl">📚</div>
          <h1 className="mt-5 text-2xl font-bold text-slate-900">Course Details Unavailable</h1>
          <p className="mt-2 text-slate-500">{error || "The course you are looking for is unavailable."}</p>
          {error && <button onClick={reload} className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-bold text-white">Try again</button>}
          <div><Link to="/courses" className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-white">Explore Courses</Link></div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-800 text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-20">
          <Link to="/courses" className="text-sm text-indigo-300 hover:text-white">← Back to Courses</Link>
          <div className="mt-9 max-w-3xl">
            <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm">{course.category}</span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">{course.title}</h1>
            <p className="mt-4 text-lg text-indigo-200">{course.tagline}</p>
            <p className="mt-5 leading-7 text-slate-300">{course.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-lg bg-white/10 px-4 py-2 text-sm">🕒 {course.duration || "Duration TBA"}</span>
              <span className="rounded-lg bg-white/10 px-4 py-2 text-sm">📖 {course.level || "All levels"}</span>
              <span className="rounded-lg bg-white/10 px-4 py-2 text-sm">💻 {course.mode || "Online"}</span>
              <span className="rounded-lg bg-white/10 px-4 py-2 text-sm">💰 {hasCourseFee ? "₹" + Number(course.price).toLocaleString("en-IN") : "Fee to be announced"}</span>
            </div>
            {hasCourseFee ? (
              <Link to={"/enrollment/" + course.slug} className="mt-9 inline-block rounded-xl bg-white px-7 py-3.5 font-bold text-indigo-700 transition hover:bg-indigo-50">Enroll in This Course →</Link>
            ) : (
              <p className="mt-9 inline-block rounded-xl bg-white/10 px-7 py-3.5 text-sm font-semibold text-white">Enrollment opens when the course fee is configured.</p>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <section className="rounded-2xl border bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900">Course Highlights</h2>
              {course.highlights?.length ? (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {course.highlights.map((item, index) => <div key={index} className="flex items-start gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm text-green-700">✓</span><p className="text-sm leading-6 text-slate-600">{item}</p></div>)}
                </div>
              ) : <p className="mt-4 text-sm text-slate-500">Course highlights will be updated soon.</p>}
            </section>

            <section className="rounded-2xl border bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900">Syllabus & Subjects</h2>
              <p className="mt-2 text-sm text-slate-500">Explore the subjects and topics included in this programme.</p>
              {course.subjects?.length ? (
                <div className="mt-7 space-y-5">
                  {course.subjects.map((subject, index) => (
                    <div key={subject.name || index} className="rounded-xl border border-slate-200 p-5">
                      <h3 className="text-lg font-bold text-slate-900">{subject.name}</h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {(subject.topics || []).map((topic, topicIndex) => <span key={topicIndex} className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-600">{topic}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : <p className="mt-5 text-sm text-slate-500">Syllabus will be published soon.</p>}
            </section>

            <section className="rounded-2xl border bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900">Examination Pattern</h2>
              {course.examPattern?.length ? (
                <div className="mt-6 space-y-5">
                  {course.examPattern.map((stage, index) => (
                    <div key={stage.stage || index} className="flex gap-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">{index + 1}</div>
                      <div><h3 className="font-semibold text-slate-900">{stage.stage}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{stage.description}</p></div>
                    </div>
                  ))}
                </div>
              ) : <p className="mt-4 text-sm text-slate-500">Examination pattern will be updated soon.</p>}
            </section>

            <section className="rounded-2xl border bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900">Eligibility</h2>
              <p className="mt-4 leading-7 text-slate-600">{course.eligibility || "Check the latest official examination notification for eligibility."}</p>
            </section>

            <section className="rounded-2xl border bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
              {course.faqs?.length ? (
                <div className="mt-6 space-y-5">
                  {course.faqs.map((faq, index) => <div key={index} className="border-b border-slate-200 pb-5 last:border-0"><h3 className="font-semibold text-slate-900">{faq.question}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{faq.answer}</p></div>)}
                </div>
              ) : <p className="mt-4 text-sm text-slate-500">FAQs will be added soon.</p>}
            </section>
          </div>

          <aside>
            <div className="rounded-2xl border bg-white p-6 lg:sticky lg:top-24">
              <p className="text-sm font-semibold text-indigo-600">START YOUR PREPARATION</p>
              <h2 className="mt-3 text-2xl font-bold text-slate-900">Ready to Join?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">Continue to enrollment to check your details and the current course fee.</p>
              <div className="mt-6 space-y-4 border-t border-slate-200 pt-6">
                <div className="flex justify-between gap-3 text-sm"><span className="text-slate-500">Course</span><span className="text-right font-semibold text-slate-800">{course.title}</span></div>
                <div className="flex justify-between gap-3 text-sm"><span className="text-slate-500">Duration</span><span className="font-semibold text-slate-800">{course.duration || "TBA"}</span></div>
                <div className="flex justify-between gap-3 text-sm"><span className="text-slate-500">Mode</span><span className="font-semibold text-slate-800">{course.mode || "Online"}</span></div>
                <div className="flex justify-between gap-3 text-sm"><span className="text-slate-500">Course fee</span><span className="font-semibold text-slate-800">{hasCourseFee ? "₹" + coursePrice.toLocaleString("en-IN") : "To be announced"}</span></div>
              </div>
              {hasCourseFee ? (
                <Link to={"/enrollment/" + course.slug} className="mt-7 block w-full rounded-xl bg-indigo-600 py-3.5 text-center font-bold text-white transition hover:bg-indigo-700">Enroll Now</Link>
              ) : (
                <button type="button" disabled className="mt-7 block w-full cursor-not-allowed rounded-xl bg-slate-300 py-3.5 text-center font-bold text-slate-600">Fee not configured</button>
              )}
              <p className="mt-4 text-center text-xs text-slate-400">{hasCourseFee ? "The server confirms the final fee before creating a payment order." : "Online payment will be enabled after the institute sets this course fee."}</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default CourseDetails;
