import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "../api/client";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const { order, enrollmentId, razorpayKey, course, student } =
    location.state || {};
  const expectedAmountPaise = Math.round(Number(course?.price) * 100);
  const hasMatchingAmount =
    Number.isSafeInteger(expectedAmountPaise) &&
    expectedAmountPaise > 0 &&
    Number(order?.amount) === expectedAmountPaise;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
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

  const recordPaymentAttempt = async (failureType, reason) => {
    try {
      await apiRequest("/payment/failure", {
        method: "POST",
        auth: true,
        body: {
          enrollmentId,
          razorpay_order_id: order.id,
          failureType,
          reason: reason || "",
        },
      });
    } catch (recordError) {
      console.error("Unable to record payment attempt:", recordError.message);
    }
  };

  const handlePayment = async () => {
    setError("");

    if (!hasMatchingAmount) {
      setError("Course fee and payment order do not match. Please start enrollment again.");
      return;
    }

    if (!order?.id || !enrollmentId || !razorpayKey) {
      setError("Payment details are missing. Please start enrollment again.");
      return;
    }

    if (!localStorage.getItem("vidyaoneToken")) {
      navigate("/login", {
        state: { redirectTo: "/courses" },
      });
      return;
    }

    try {
      setLoading(true);

      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error("Unable to load Razorpay. Please try again.");
      }

      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "VidyaOne",
        description: "Enrollment for " + (course?.title || "Course"),
        order_id: order.id,
        prefill: {
          name: student?.studentName || student?.name || "",
          email: student?.email || "",
          contact: student?.phone || "",
        },

        handler: async (paymentResponse) => {
          try {
            setLoading(true);
            setError("");

            await apiRequest("/payment/verify", {
              method: "POST",
              auth: true,
              body: {
                enrollmentId,
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
              },
            });

            navigate(
              "/payment-success?enrollmentId=" +
                encodeURIComponent(enrollmentId),
              {
                replace: true,
                state: { course, enrollmentId },
              }
            );
          } catch (verificationError) {
            setError(
              verificationError.message ||
                "Payment verification failed. Contact support if money was deducted."
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: async () => {
            await recordPaymentAttempt(
              "Cancelled",
              "Checkout was closed by the student."
            );
            setLoading(false);
          },
        },

        theme: {
          color: "#4f46e5",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", async (response) => {
        const reason =
          response.error?.description ||
          "Payment failed. Please try again.";

        setError(reason);
        await recordPaymentAttempt("Failed", reason);
        setLoading(false);
      });

      razorpay.open();
    } catch (paymentError) {
      setError(paymentError.message || "Unable to start payment.");
      setLoading(false);
    }
  };

  if (!order || !enrollmentId || !razorpayKey || !course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
          <h1 className="text-2xl font-bold text-gray-900">Payment Details Not Found</h1>
          <p className="mt-3 text-gray-600">Please select your course and complete the enrollment form first.</p>
          <button onClick={() => navigate("/courses")} className="mt-6 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800">Explore Courses</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">🔒</div>
          <h1 className="mt-5 text-3xl font-bold text-gray-900">Secure Payment</h1>
          <p className="mt-2 text-gray-500">Complete your course enrollment payment.</p>
        </div>

        <div className="mt-8 rounded-xl bg-gray-50 p-5">
          <p className="text-sm text-gray-500">Selected Course</p>
          <h2 className="mt-1 text-xl font-bold text-gray-900">{course.title}</h2>
          <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4">
            <span className="font-medium text-gray-600">Course Fee</span>
            <span className="text-2xl font-bold text-blue-800">₹{(order.amount / 100).toLocaleString("en-IN")}</span>
          </div>
        </div>

        {!hasMatchingAmount && <div role="alert" className="mt-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">The amount in this payment order does not match the course fee. Please return to the course and start enrollment again.</div>}

        {error && <div role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-600">{error}</div>}

        <button onClick={handlePayment} disabled={loading || !hasMatchingAmount} className="mt-7 w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? "Processing..." : "Pay Securely →"}
        </button>

        <div className="mt-5 text-center">
          <p className="text-xs text-gray-500">🔒 Secure payment powered by Razorpay.</p>
          <p className="mt-2 text-xs text-gray-400">Your enrollment will be activated only after server-side payment verification.</p>
        </div>
      </div>
    </div>
  );
}

export default Payment;
