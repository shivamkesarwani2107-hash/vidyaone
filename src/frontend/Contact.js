import { useState } from "react";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import { apiRequest } from "../api/client";
import useApiResource from "../api/useApiResource";

const enquiryTypes = [
  "Course information",
  "Admission and enrollment",
  "Technical support",
  "General enquiry",
];

function Contact() {
  const { data: settingsData, loading: settingsLoading } = useApiResource("/site/settings");
  const settings = settingsData?.settings || {};

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    enquiryType: enquiryTypes[0],
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setFeedback({ type: "", message: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      const response = await apiRequest("/contact", {
        method: "POST",
        body: formData,
      });

      setFeedback({
        type: "success",
        message: response.message + (response.enquiryId ? " Reference: " + response.enquiryId : ""),
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        enquiryType: enquiryTypes[0],
        message: "",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.message || "Unable to submit your enquiry.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="overflow-hidden bg-slate-50">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <p className="text-xs font-extrabold tracking-[0.22em] text-indigo-300">WE ARE HERE TO HELP</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let us help you take the
              <span className="block bg-gradient-to-r from-indigo-300 to-cyan-200 bg-clip-text text-transparent">next step.</span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-slate-300">Have a question about a course, enrollment or the platform? Send your enquiry directly to the VidyaOne team.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-10">
        <aside className="space-y-5">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-700 to-slate-950 p-7 text-white sm:p-8">
            <p className="text-xs font-extrabold tracking-[0.18em] text-indigo-200">CONTACT INFORMATION</p>
            <h2 className="mt-3 text-2xl font-extrabold text-white">Talk to the VidyaOne team.</h2>
            <p className="mt-3 text-sm leading-7 text-indigo-100">Official contact details are maintained by the institute.</p>

            {settingsLoading ? (
              <div className="mt-7"><Loading message="Loading contact details..." /></div>
            ) : (
              <div className="mt-7 space-y-3">
                {settings.contactEmail && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">Email</p>
                    <a href={"mailto:" + settings.contactEmail} className="mt-1 block break-all font-semibold text-white hover:underline">{settings.contactEmail}</a>
                  </div>
                )}
                {settings.contactPhone && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">Phone</p>
                    <a href={"tel:" + settings.contactPhone} className="mt-1 block font-semibold text-white hover:underline">{settings.contactPhone}</a>
                  </div>
                )}
                {settings.address && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">Address</p>
                    <p className="mt-1 font-semibold text-white">{settings.address}</p>
                  </div>
                )}
                {settings.whatsapp && (
                  <a href={"https://wa.me/" + settings.whatsapp.replace(/\D/g, "")} target="_blank" rel="noreferrer" className="inline-flex rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-600">Chat on WhatsApp →</a>
                )}
                {!settings.contactEmail && !settings.contactPhone && !settings.address && !settings.whatsapp && (
                  <p className="rounded-xl border border-white/10 bg-white/[0.07] p-4 text-sm leading-6 text-indigo-100">The institute has not added public contact details yet. You can still submit an enquiry.</p>
                )}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-extrabold text-slate-950">Need course information first?</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">Browse published preparation courses and their syllabus.</p>
            <Link to="/courses" className="mt-4 inline-flex text-sm font-bold text-indigo-700 hover:text-indigo-900">Explore courses →</Link>
          </div>
        </aside>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <p className="text-xs font-extrabold tracking-[0.18em] text-indigo-600">SEND AN ENQUIRY</p>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-3xl">Tell us how we can help.</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">Your message will be submitted to the backend and saved in the VidyaOne database.</p>

          {feedback.message && (
            <div role="status" className={"mt-6 rounded-xl p-4 text-sm leading-6 " + (feedback.type === "success" ? "border border-emerald-200 bg-emerald-50 text-emerald-800" : "border border-rose-200 bg-rose-50 text-rose-700")}>
              {feedback.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-slate-700">Full name *</label>
                <input id="contact-name" name="name" value={formData.name} onChange={handleChange} minLength={2} maxLength={100} required className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10" placeholder="Enter your name" />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-bold text-slate-700">Email address *</label>
                <input id="contact-email" name="email" type="email" value={formData.email} onChange={handleChange} maxLength={254} required className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10" placeholder="you@example.com" />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-phone" className="mb-2 block text-sm font-bold text-slate-700">Phone number (optional)</label>
                <input id="contact-phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} maxLength={20} className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10" placeholder="Your mobile number" />
              </div>
              <div>
                <label htmlFor="contact-type" className="mb-2 block text-sm font-bold text-slate-700">Enquiry type</label>
                <select id="contact-type" name="enquiryType" value={formData.enquiryType} onChange={handleChange} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10">
                  {enquiryTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-slate-700">Your message *</label>
              <textarea id="contact-message" name="message" rows={6} value={formData.message} onChange={handleChange} minLength={10} maxLength={5000} required className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10" placeholder="Write your question or describe the issue..." />
              <p className="mt-2 text-xs text-slate-400">Minimum 10 characters. Maximum 5,000 characters.</p>
            </div>

            <button type="submit" disabled={submitting} className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
              {submitting ? "Submitting enquiry..." : "Submit enquiry →"}
            </button>
          </form>
        </section>
      </section>
    </main>
  );
}

export default Contact;
