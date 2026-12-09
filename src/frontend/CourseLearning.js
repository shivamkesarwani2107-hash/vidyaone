
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loading from "../components/Loading";

function CourseLearning() {
  const { enrollmentId } = useParams();

  const [course, setCourse] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    const fetchCourseContent = async () => {
      try {
        const token = localStorage.getItem("vidyaoneToken");

        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/enrollment/${enrollmentId}/content`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to load course content."
          );
        }

        setCourse(data.course);
        setMaterials(data.materials || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourseContent();
  }, [enrollmentId]);

  const handleAskAI = async (e) => {
    e.preventDefault();

    if (!question.trim()) {
      setAiError("Please enter your question.");
      return;
    }

    try {
      setAsking(true);
      setAiError("");
      setAnswer("");

      const token = localStorage.getItem("vidyaoneToken");

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/ai/ask`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            enrollmentId,
            question: question.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "AI assistant is unavailable.");
      }

      setAnswer(data.answer || "No answer was returned.");
    } catch (err) {
      setAiError(err.message || "Unable to get an answer.");
    } finally {
      setAsking(false);
    }
  };

  if (loading) {
    return <Loading message="Loading your course..." />;
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow">
          <h2 className="text-xl font-bold text-gray-900">
            Course Unavailable
          </h2>

          <p className="mt-3 text-sm text-red-600">{error}</p>

          <Link
            to="/dashboard"
            className="mt-6 inline-block rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-800 to-indigo-700 px-4 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/dashboard"
            className="text-sm text-blue-200 hover:text-white"
          >
            ← Back to Dashboard
          </Link>

          <h1 className="mt-5 text-3xl font-bold">
            {course?.title || "My Course"}
          </h1>

          <p className="mt-3 max-w-2xl text-blue-100">
            {course?.description || "Continue your learning journey."}
          </p>
        </div>
      </div>

      <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-3">

        <section className="lg:col-span-2">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Course Materials
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Access your study materials and learning resources.
            </p>
          </div>

          {materials.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
              <div className="text-4xl">📚</div>

              <h3 className="mt-4 text-lg font-bold text-gray-800">
                Materials Coming Soon
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Your institute has not uploaded course materials yet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {materials.map((material) => (
                <div
                  key={material._id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-2xl">
                      📄
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {material.title}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {material.description || "Study material"}
                      </p>
                    </div>
                  </div>

                  {material.fileUrl && (
                    <a
                      href={material.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg bg-blue-700 px-5 py-2 text-center text-sm font-semibold text-white hover:bg-blue-800"
                    >
                      Open Material
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <aside>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
                🤖
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  VidyaOne AI
                </h2>

                <p className="text-xs text-green-600">
                  Course Learning Assistant
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-6 text-gray-600">
              Ask questions about your selected course. The assistant
              will use the course learning material when available.
            </p>

            <form onSubmit={handleAskAI} className="mt-5">
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                rows={4}
                placeholder="Ask your course-related question..."
                className="w-full resize-none rounded-xl border border-gray-300 p-4 text-sm outline-none focus:border-blue-600"
              />

              {aiError && (
                <p className="mt-2 text-sm text-red-600">
                  {aiError}
                </p>
              )}

              <button
                type="submit"
                disabled={asking}
                className="mt-3 w-full rounded-xl bg-indigo-700 px-5 py-3 font-semibold text-white hover:bg-indigo-800 disabled:opacity-60"
              >
                {asking ? "Thinking..." : "Ask AI →"}
              </button>
            </form>

            {answer && (
              <div className="mt-5 rounded-xl bg-indigo-50 p-4">
                <h3 className="font-semibold text-indigo-900">
                  AI Answer
                </h3>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-700">
                  {answer}
                </p>
              </div>
            )}
          </div>
        </aside>

      </main>
    </div>
  );
}

export default CourseLearning;
