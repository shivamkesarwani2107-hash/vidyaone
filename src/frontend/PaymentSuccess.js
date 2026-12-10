import { Link, useSearchParams } from "react-router-dom";
import Loading from "../components/Loading";
import useApiResource from "../api/useApiResource";

function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const enrollmentId = searchParams.get("enrollmentId") || "";

  const { data, loading, error, reload } = useApiResource(
    enrollmentId ? "/enrollment/" + encodeURIComponent(enrollmentId) : "/enrollment/invalid",
    true
  );

  if (loading) return <Loading message="Verifying your enrollment status..." />;

  if (error || !data?.enrollment) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg">
          <h1 className="text-2xl font-bold text-gray-900">Enrollment details unavailable</h1>
          <p className="mt-3 text-sm leading-7 text-gray-600">{error || "No enrollment record was found."}</p>
          <button onClick={reload} className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white">Try again</button>
          <Link to="/dashboard" className="mt-3 block text-sm font-semibold text-indigo-700">Go to Dashboard</Link>
        </div>
      </main>
    );
  }

  const enrollment = data.enrollment;
  const isPaid = enrollment.paymentStatus === "Paid" && enrollment.status === "Active";

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg">
        <div className={"mx-auto flex h-24 w-24 items-center justify-center rounded-full " + (isPaid ? "bg-green-100" : "bg-amber-100")}>
          <span className="text-5xl">{isPaid ? "✓" : "⌛"}</span>
        </div>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          {isPaid ? "Payment Verified!" : "Payment Pending"}
        </h1>

        <p className="mt-3 text-gray-600">
          {isPaid
            ? "Your payment has been verified by the server and your course enrollment is active."
            : "Your enrollment is not active yet. Please do not make another payment before checking with support."}
        </p>

        <div className="mt-7 rounded-xl bg-gray-50 p-5 text-left">
          <h2 className="font-semibold text-gray-800">Enrollment Details</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-gray-500">Course</span>
              <span className="text-right font-semibold text-gray-800">{enrollment.course?.title || "Course"}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-gray-500">Enrollment ID</span>
              <span className="break-all text-right font-semibold text-gray-800">{enrollment._id}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-gray-500">Payment Status</span>
              <span className={"font-semibold " + (isPaid ? "text-green-600" : "text-amber-600")}>{enrollment.paymentStatus}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-gray-500">Enrollment Status</span>
              <span className="font-semibold text-gray-800">{enrollment.status}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <Link to="/dashboard" className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800">Go to Dashboard →</Link>
          <Link to="/courses" className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50">Explore More Courses</Link>
        </div>
      </div>
    </main>
  );
}

export default PaymentSuccess;
