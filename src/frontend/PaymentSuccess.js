
import { Link, useLocation } from "react-router-dom";

function PaymentSuccess() {
  const location = useLocation();

  const { course, enrollmentId } = location.state || {};

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg">

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-14 w-14 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          Payment Successful!
        </h1>

        <p className="mt-3 text-gray-600">
          Congratulations! Your payment has been verified successfully.
        </p>

        <div className="mt-7 rounded-xl bg-gray-50 p-5 text-left">
          <h2 className="font-semibold text-gray-800">
            Enrollment Details
          </h2>

          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-gray-500">Course</span>
              <span className="text-right font-semibold text-gray-800">
                {course?.title || "Your enrolled course"}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-gray-500">Enrollment ID</span>
              <span className="break-all text-right font-semibold text-gray-800">
                {enrollmentId || "Available in your dashboard"}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-gray-500">Payment Status</span>
              <span className="font-semibold text-green-600">
                Verified
              </span>
            </div>
          </div>
        </div>

        <p className="mt-5 text-sm text-gray-500">
          Your course access will be available in your student dashboard.
          A confirmation email will also be sent to your registered email.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            to="/dashboard"
            className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Go to Dashboard →
          </Link>

          <Link
            to="/courses"
            className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Explore More Courses
          </Link>
        </div>

      </div>
    </div>
  );
}

export default PaymentSuccess;
