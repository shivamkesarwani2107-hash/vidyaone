
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../components/Loading";

function Enrollment() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const savedUser = JSON.parse(
    localStorage.getItem("vidyaoneUser") || "{}"
  );

  const [formData, setFormData] = useState({
    studentName: savedUser.name || "",
    email: savedUser.email || "",
    phone: savedUser.phone || "",
  });

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/courses/${slug}`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Course not found.");
        }

        setCourse(data.course);
      } catch (err) {
        setError(err.message || "Unable to load course.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [slug]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("vidyaoneToken");

    if (!token) {
      navigate("/login", {
        state: {
          redirectTo: `/enrollment/${slug}`,
        },
      });
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/enrollment/create-order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            courseSlug: slug,
            studentName: formData.studentName,
            email: formData.email,
            phone: formData.phone,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to start enrollment.");
      }

      navigate("/payment", {
        state: {
          order: data.order,
          enrollmentId: data.enrollmentId,
          razorpayKey: data.razorpayKey,
          course: data.course,
        },
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loading message="Loading course details..." />;
  }

  if (error && !course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">

        <div className="rounded-2xl bg-gradient-to-br from-blue-800 to-indigo-700 p-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
            Your Selected Course
          </p>

          <h1 className="mt-4 text-3xl font-bold">
            {course?.title}
          </h1>

          <p className="mt-4 leading-7 text-blue-100">
            {course?.description}
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-sm text-blue-200">Duration</p>
              <p className="mt-1 font-semibold">
                {course?.duration || "As per batch"}
              </p>
            </div>

            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-sm text-blue-200">Mode</p>
              <p className="mt-1 font-semibold">
                {course?.mode || "As per institute"}
              </p>
            </div>
          </div>

          <p className="mt-8 text-sm text-blue-200">
            Course fee will be calculated securely by VidyaOne's server.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900">
            Enrollment Form
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Enter your details to continue to payment.
          </p>

          {error && (
            <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Student Name
              </label>

              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                placeholder="Enter student name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Mobile Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10 digit mobile number"
                pattern="[0-9]{10}"
                maxLength={10}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Processing..." : "Continue to Payment →"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-gray-500">
            Your enrollment will be confirmed only after successful payment verification.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Enrollment;
