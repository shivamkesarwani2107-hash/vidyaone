
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";

function CourseDetails() {
  const { slug } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCourseDetails = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/courses/${slug}`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Course not found");
      }

      setCourse(data.course);
    } catch (error) {
      console.error("Course Details Error:", error);
      setCourse(null);
      toast.error(error.message || "Unable to load course");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchCourseDetails();
  }, [fetchCourseDetails]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center px-5">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />

          <p className="text-slate-600 mt-4">
            Loading course details...
          </p>
        </div>
      </main>
    );
  }

  if (!course) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-5">
        <div className="text-center">
          <div className="text-6xl">📚</div>

          <h1 className="text-2xl font-bold text-slate-900 mt-5">
            Course Not Found
          </h1>

          <p className="text-slate-500 mt-2">
            The course you're looking for is unavailable.
          </p>

          <Link
            to="/courses"
            className="inline-block mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
          >
            Explore Courses
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 min-h-screen">

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-14 md:py-20">

          <Link
            to="/courses"
            className="text-indigo-300 text-sm hover:text-white"
          >
            ← Back to Courses
          </Link>

          <div className="mt-9 max-w-3xl">

            <span className="inline-block bg-white/10 px-4 py-2 rounded-full text-sm">
              {course.category}
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-5 leading-tight">
              {course.title}
            </h1>

            <p className="text-indigo-200 mt-4 text-lg">
              {course.tagline}
            </p>

            <p className="text-slate-300 leading-7 mt-5">
              {course.description}
            </p>

            <div className="flex flex-wrap gap-3 mt-7">

              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">
                🕒 {course.duration}
              </span>

              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">
                📖 {course.level}
              </span>

              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">
                💻 {course.mode}
              </span>

            </div>

            <Link
              to={`/enrollment/${course.slug}`}
              className="inline-block mt-9 bg-white text-indigo-700 hover:bg-indigo-50 px-7 py-3.5 rounded-xl font-bold transition"
            >
              Enroll in This Course →
            </Link>

          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-14">

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left Content */}
          <div className="lg:col-span-2 space-y-10">

            {/* Highlights */}
            <div className="bg-white border rounded-2xl p-6 sm:p-8">

              <h2 className="text-2xl font-bold text-slate-900">
                Course Highlights
              </h2>

              <div className="grid sm:grid-cols-2 gap-4 mt-6">

                {(course.highlights || []).map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <span className="w-6 h-6 flex-shrink-0 flex items-center justify-center rounded-full bg-green-100 text-green-700 text-sm">
                      ✓
                    </span>

                    <p className="text-slate-600 text-sm leading-6">
                      {item}
                    </p>
                  </div>
                ))}

              </div>
            </div>

            {/* Subjects */}
            <div className="bg-white border rounded-2xl p-6 sm:p-8">

              <h2 className="text-2xl font-bold text-slate-900">
                Syllabus & Subjects
              </h2>

              <p className="text-slate-500 mt-2 text-sm">
                Explore the subjects and topics included in this programme.
              </p>

              <div className="mt-7 space-y-5">

                {(course.subjects || []).map((subject, index) => (
                  <div
                    key={index}
                    className="border border-slate-200 rounded-xl p-5"
                  >

                    <h3 className="font-bold text-lg text-slate-900">
                      {subject.name}
                    </h3>

                    <div className="flex flex-wrap gap-2 mt-4">

                      {(subject.topics || []).map((topic, topicIndex) => (
                        <span
                          key={topicIndex}
                          className="bg-slate-100 text-slate-600 text-sm px-3 py-2 rounded-lg"
                        >
                          {topic}
                        </span>
                      ))}

                    </div>

                  </div>
                ))}

              </div>
            </div>

            {/* Exam Pattern */}
            <div className="bg-white border rounded-2xl p-6 sm:p-8">

              <h2 className="text-2xl font-bold text-slate-900">
                Examination Pattern
              </h2>

              <div className="mt-6 space-y-5">

                {(course.examPattern || []).map((stage, index) => (
                  <div key={index} className="flex gap-4">

                    <div className="w-9 h-9 flex-shrink-0 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                      {index + 1}
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {stage.stage}
                      </h3>

                      <p className="text-slate-600 text-sm leading-7 mt-2">
                        {stage.description}
                      </p>
                    </div>

                  </div>
                ))}

              </div>

            </div>

            {/* Eligibility */}
            <div className="bg-white border rounded-2xl p-6 sm:p-8">

              <h2 className="text-2xl font-bold text-slate-900">
                Eligibility
              </h2>

              <p className="text-slate-600 leading-7 mt-4">
                {course.eligibility}
              </p>

            </div>

            {/* FAQs */}
            <div className="bg-white border rounded-2xl p-6 sm:p-8">

              <h2 className="text-2xl font-bold text-slate-900">
                Frequently Asked Questions
              </h2>

              <div className="mt-6 space-y-5">

                {(course.faqs || []).map((faq, index) => (
                  <div
                    key={index}
                    className="border-b border-slate-200 pb-5 last:border-0"
                  >

                    <h3 className="font-semibold text-slate-900">
                      {faq.question}
                    </h3>

                    <p className="text-slate-600 text-sm leading-7 mt-2">
                      {faq.answer}
                    </p>

                  </div>
                ))}

              </div>

            </div>

          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-1">

            <div className="bg-white border rounded-2xl p-6 lg:sticky lg:top-24">

              <p className="text-sm font-semibold text-indigo-600">
                START YOUR PREPARATION
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mt-3">
                Ready to Join?
              </h2>

              <p className="text-slate-500 text-sm leading-6 mt-3">
                Enroll in this programme and begin your preparation journey.
              </p>

              <div className="border-t border-slate-200 mt-6 pt-6 space-y-4">

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">Course</span>
                  <span className="font-semibold text-slate-800 text-right">
                    {course.title}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">Duration</span>
                  <span className="font-semibold text-slate-800">
                    {course.duration}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">Mode</span>
                  <span className="font-semibold text-slate-800">
                    {course.mode}
                  </span>
                </div>

              </div>

              <Link
                to={`/enrollment/${course.slug}`}
                className="block text-center w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl mt-7 transition"
              >
                Enroll Now
              </Link>

              <p className="text-xs text-slate-400 text-center mt-4">
                Course fee will be displayed during enrollment.
              </p>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}

export default CourseDetails;
