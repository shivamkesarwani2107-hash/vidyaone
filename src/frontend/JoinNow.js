
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function JoinNow() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      return toast.warning("Passwords do not match");
    }

    if (form.password.length < 8) {
      return toast.warning("Password must be at least 6 characters");
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: form.phone,
            password: form.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        return toast.error(data.message || "Signup failed");
      }

      toast.success(data.message);
      navigate("/login");
    } catch (error) {
      console.error("Signup Error:", error);
      toast.error("Cannot connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[75vh] bg-slate-50 flex items-center justify-center px-6 py-16">
      <div className="bg-white border rounded-2xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-slate-900">
          Create Your Account
        </h1>
        <p className="text-slate-500 mt-2">
          Sign up to start your learning journey.
        </p>

        <form onSubmit={handleSignup} className="space-y-5 mt-8">
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            name="phone"
            type="tel"
            placeholder="Mobile Number"
            maxLength={10}
            value={form.phone}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            name="password"
            type="password"
            minLength={8}
            placeholder="Create Password"
            value={form.password}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            name="confirmPassword"
            type="password"
            minLength={8}
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 mt-6">
          Already have an account?
          <Link to="/login" className="text-indigo-600 font-semibold ml-2">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}

export default JoinNow;
