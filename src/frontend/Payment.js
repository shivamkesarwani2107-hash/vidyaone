
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const { order, enrollmentId, razorpayKey, course } =
    location.state || {};

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setError("");

    if (!order?.id || !enrollmentId || !razorpayKey) {
      setError("Payment details are missing. Please start enrollment again.");
      return;
    }

    try {
      setLoading(true);

      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error("Unable to load Razorpay. Please try again.");
      }

      const token = localStorage.getItem("vidyaoneToken");

      if (!token) {
        navigate("/login", {
          state: { redirectTo: "/courses" },
        });
        return;
      }

      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "VidyaOne",
        description: `Enrollment for ${course?.title || "Course"}`,
        order_id: order.id,

        handler: async function (paymentResponse) {
          try {
            setLoading(true);
            setError("");

            const response = await fetch(
              `${process.env.REACT_APP_API_URL}/payment/verify`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                  enrollmentId,
                  razorpay_order_id: paymentResponse.razorpay_order_id,
                  razorpay_payment_id: paymentResponse.razorpay_payment_id,
                  razorpay_signature: paymentResponse.razorpay_signature,
                }),
              }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
              throw new Error(
                data.message || "Payment verification failed."
              );
            }

            navigate("/payment-success", {
              replace: true,
              state: {
                course: course,
                enrollmentId,
              },
            });
          } catch (err) {
            setError(
              err.message ||
                "Payment verification failed. Please contact support."
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },

        theme: {
          color: "#1d4ed8",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        setError(
          response.error?.description || "Payment failed. Please try again."
        );
        setLoading(false);
      });

      razorpay.open();
    } catch (err) {
      setError(err.message || "Unable to start payment.");
      setLoading(false);
    }
  };

  if (!order || !enrollmentId || !razorpayKey || !course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
          <h1 className="text-2xl font-bold text-gray-900">
            Payment Details Not Found
          </h1>

          <p className="mt-3 text-gray-600">
            Please select your course and complete the enrollment form first.
          </p>

          <button
            onClick={() => navigate("/courses")}
            className="mt-6 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Explore Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
            🔒
          </div>

          <h1 className="mt-5 text-3xl font-bold text-gray-900">
            Secure Payment
          </h1>

          <p className="mt-2 text-gray-500">
            Complete your course enrollment payment.
          </p>
        </div>

        <div className="mt-8 rounded-xl bg-gray-50 p-5">
          <p className="text-sm text-gray-500">Selected Course</p>

          <h2 className="mt-1 text-xl font-bold text-gray-900">
            {course.title}
          </h2>

          <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4">
            <span className="font-medium text-gray-600">
              Amount to Pay
            </span>

            <span className="text-2xl font-bold text-blue-800">
              ₹{(order.amount / 100).toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        {error && (
          <div className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <button
          onClick={handlePayment}
          disabled={loading}
          className="mt-7 w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Processing..." : "Pay Securely →"}
        </button>

        <div className="mt-5 text-center">
          <p className="text-xs text-gray-500">
            🔒 Secure payment powered by Razorpay.
          </p>

          <p className="mt-2 text-xs text-gray-400">
            Your enrollment will be activated only after server-side payment verification.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Payment;
