
function JoinNow() {
  return (
    <main className="min-h-[75vh] bg-slate-50 flex items-center justify-center px-6 py-16">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-slate-900">Join VidyaOne</h1>
        <p className="text-slate-500 mt-2">
          Register your interest and our team will contact you.
        </p>

        <form className="space-y-5 mt-8">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />
          <input
            type="tel"
            placeholder="Mobile Number"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />

          <select
            defaultValue=""
            className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-600 outline-none focus:border-indigo-600"
          >
            <option value="" disabled>Select Course</option>
            <option>UPSC Foundation</option>
            <option>SSC Preparation</option>
            <option>Banking Preparation</option>
          </select>

          <button
            type="button"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold"
          >
            Submit Registration
          </button>
        </form>
      </div>
    </main>
  );
}

export default JoinNow;
