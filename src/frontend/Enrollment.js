import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loading from "../components/Loading";
import { apiRequest } from "../api/client";

function Enrollment() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  let savedUser = {};
  try {
    savedUser = JSON.parse(localStorage.getItem("vidyaoneUser") || "{}");
  } catch {
    savedUser = {};
  }

  const hasCourseFee = Number(course?.price) > 0;

  const [formData, setFormData] = useState({
    studentName: savedUser.name || "",
    email: savedUser.email || "",
    phone: savedUser.phone || "",
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    apiRequest("/courses/" + encodeURIComponent(slug || ""))
      .then((data) => {
        if (active) setCourse(data.course);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Unable to load course.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [slug]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!localStorage.getItem("vidyaoneToken")) {
      navigate("/login", { state: { redirectTo: "/enrollment/" + slug } });
      return;
    }

    if (!hasCourseFee) {
      setError("This course fee has not been configured yet. Please contact VidyaOne.");
      return;
    }

    setSubmitting(true);

    try {
      const data = await apiRequest("/enrollment/create-order", {
        method: "POST",
        auth: true,
        body: {
          courseSlug: slug,
          studentName: formData.studentName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
        },
      });

      navigate("/payment", {
        state: {
          order: data.order,
          enrollmentId: data.enrollmentId,
          razorpayKey: data.razorpayKey,
          course: data.course,
          student: formData,
        },
      });
    } catch (requestError) {
      setError(requestError.message || "Unable to start enrollment.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading message="Loading course details..." />;

  if (error && !course) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Course unavailable</h1>
        <p className="mt-3 text-slate-500">{error}</p>
        <Link to="/courses" className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white">Back to courses</Link>
      </main>
    );
  }

  if (!course) return null;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        <div className="rounded-2xl bg-gradient-to-br from-blue-800 to-indigo-700 p-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">Your Selected Course</p>
          <h1 className="mt-4 text-3xl font-bold text-white">{course.title}</h1>
          <p className="mt-4 leading-7 text-blue-100">{course.description}</p>
          <div className="mt-8 space-y-4">
            <div className="rounded-xl bg-white/10 p-4"><p className="text-sm text-blue-200">Duration</p><p className="mt-1 font-semibold">{course.duration || "As per batch"}</p></div>
            <div className="rounded-xl bg-white/10 p-4"><p className="text-sm text-blue-200">Mode</p><p className="mt-1 font-semibold">{course.mode || "Online"}</p></div>
            <div className="rounded-xl bg-white/10 p-4"><p className="text-sm text-blue-200">Course fee</p><p className="mt-1 font-semibold">{hasCourseFee ? "₹" + Number(course.price).toLocaleString("en-IN") : "Fee to be announced"}</p></div>
          </div>
          <p className="mt-8 text-sm text-blue-200">The final course fee is verified by the server.</p>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900">Enrollment Form</h2>
          <p className="mt-2 text-sm text-gray-500">Enter your details to continue to payment.</p>
          {error && <div role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="studentName" className="mb-2 block text-sm font-medium text-gray-700">Student Name</label>
              <input id="studentName" type="text" name="studentName" value={formData.studentName} onChange={handleChange} minLength={2} maxLength={100} required className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600" />
            </div>
            <div>
              <label htmlFor="studentEmail" className="mb-2 block text-sm font-medium text-gray-700">Email Address</label>
              <input id="studentEmail" type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600" />
            </div>
            <div>
              <label htmlFor="studentPhone" className="mb-2 block text-sm font-medium text-gray-700">Mobile Number</label>
              <input id="studentPhone" type="tel" name="phone" value={formData.phone} onChange={handleChange} minLength={7} maxLength={20} required className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600" />
            </div>
            <button type="submit" disabled={submitting || !hasCourseFee} className="w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? "Creating secure order..." : hasCourseFee ? "Continue to Payment →" : "Course fee not configured"}
            </button>
          </form>
          <p className="mt-5 text-center text-xs text-gray-500">
            {hasCourseFee
              ? "The payment page opens only after the server confirms the fee and creates your secure payment order."
              : "Payment is temporarily unavailable because this course does not have a fee configured yet."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Enrollment;
