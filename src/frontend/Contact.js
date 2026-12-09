
function Contact() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <p className="text-indigo-600 font-semibold text-sm">GET IN TOUCH</p>
      <h1 className="text-4xl font-bold text-slate-900 mt-3">Contact Us</h1>
      <p className="text-slate-600 mt-4">
        Have a question? Send us a message.
      </p>

      <div className="grid md:grid-cols-2 gap-12 mt-12">
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-slate-900">Address</h3>
            <p className="text-slate-600 mt-2">Your institute address</p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Phone</h3>
            <p className="text-slate-600 mt-2">+91 XXXXX XXXXX</p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Email</h3>
            <p className="text-slate-600 mt-2">info@vidyaone.com</p>
          </div>
        </div>

        <form className="space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />
          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
          />

          <button
            type="button"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3 rounded-lg font-semibold"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}

export default Contact;
