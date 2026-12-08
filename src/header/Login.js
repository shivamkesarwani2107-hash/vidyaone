
import { Link } from "react-router-dom";

function Login() {
  return (
    <main className="min-h-[75vh] bg-slate-50 flex items-center justify-center px-6 py-16">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-slate-900">Welcome Back</h1>
        <p className="text-slate-500 mt-2">Login to your VidyaOne account.</p>

        <form className="space-y-5 mt-8">
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-600"
            />
          </div>

          <button
            type="button"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-center text-slate-600 mt-6">
          Don't have an account?{" "}
          <Link to="/join-now" className="text-indigo-600 font-semibold">
            Join Now
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
