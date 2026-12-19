import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import { apiRequest } from "../api/client";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        if (!localStorage.getItem("vidyaoneToken")) {
          navigate("/login", { state: { redirectTo: "/dashboard" }, replace: true });
          return;
        }
        const [profileData, enrollmentData] = await Promise.all([
          apiRequest("/profile", { auth: true }),
          apiRequest("/enrollment/my-enrollments", { auth: true }),
        ]);
        setUser(profileData.user);
        setEnrollments(enrollmentData.enrollments || []);
        localStorage.setItem("vidyaoneUser", JSON.stringify(profileData.user));
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("vidyaoneToken");
    localStorage.removeItem("vidyaoneUser");
    navigate("/login", { replace: true });
  };

  const activeCourses = enrollments.filter((item) => item.status === "Active");
  const pendingCourses = enrollments.filter((item) => item.status === "Pending");

  if (loading) return <Loading message="Loading your dashboard..." />;

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f9ff] px-4">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow">
          <p className="font-semibold text-red-600">{error}</p>
          <button onClick={() => window.location.reload()} className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white">Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f9ff]">
      <section className="relative overflow-hidden border-b border-indigo-100 bg-white px-4 py-10 text-slate-900">
        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-indigo-100/70 blur-3xl" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-extrabold tracking-wide text-indigo-600">YOUR LEARNING SPACE</p>
            <h1 className="mt-2 text-3xl font-extrabold">Hello, {user?.name || "Student"} 👋</h1>
            <p className="mt-2 text-slate-600">Keep learning. Every question takes you one step forward.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/ai-tutor" className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-700">✨ Ask VidyaOne AI</Link>
            <button onClick={handleLogout} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Logout</button>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Enrollments", value: enrollments.length, icon: "📚", color: "text-indigo-700" },
            { label: "Active Courses", value: activeCourses.length, icon: "✅", color: "text-emerald-600" },
            { label: "Pending Enrollments", value: pendingCourses.length, icon: "⏳", color: "text-amber-600" },
            { label: "Learning Assistant", value: "AI Tutor", icon: "🤖", color: "text-violet-700" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{item.label}</p><span className="text-xl">{item.icon}</span></div>
              <p className={`mt-3 text-2xl font-extrabold ${item.color}`}>{item.value}</p>
            </div>
          ))}
        </section>

        <Link to="/ai-tutor" className="group mb-10 grid overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-sm transition hover:shadow-lg md:grid-cols-[1.1fr_.9fr]">
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <span className="w-fit rounded-full bg-violet-50 px-3 py-1 text-xs font-extrabold text-violet-700">YOUR PERSONAL AI STUDY PARTNER</span>
            <h2 className="mt-4 text-2xl font-extrabold text-slate-950 sm:text-3xl">Stuck on a topic? Ask away.</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">Get simple explanations for classroom lessons, homework, exam preparation, maths problems and more — in Hindi, English or Hinglish.</p>
            <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white group-hover:bg-indigo-700">Start asking AI <span>→</span></span>
          </div>
          <div className="relative min-h-[190px] bg-indigo-50">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85" alt="Students studying together" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/5 to-indigo-950/25" />
            <div className="absolute bottom-4 left-4 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur"><p className="text-xs font-bold text-indigo-700">VIDYAONE AI</p><p className="text-sm font-extrabold text-slate-900">Understand, don't memorise.</p></div>
          </div>
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><h2 className="text-2xl font-extrabold text-slate-950">My Courses</h2><p className="mt-1 text-sm text-slate-500">Your enrolled courses and their current status.</p></div>
          <Link to="/courses" className="rounded-xl bg-slate-900 px-5 py-3 text-center text-sm font-bold text-white hover:bg-indigo-700">Explore courses</Link>
        </div>

        {enrollments.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="text-4xl">📚</div><h3 className="mt-4 text-lg font-extrabold text-slate-900">No courses yet</h3><p className="mt-2 text-sm text-slate-500">Browse available courses to start your learning journey.</p>
            <Link to="/courses" className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white">Browse courses</Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {enrollments.map((enrollment) => (
              <article key={enrollment._id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-start justify-between gap-3"><h3 className="font-extrabold text-slate-900">{enrollment.course?.title || enrollment.courseName}</h3><span className={`rounded-full px-3 py-1 text-xs font-bold ${enrollment.status === "Active" ? "bg-emerald-50 text-emerald-700" : enrollment.status === "Pending" ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"}`}>{enrollment.status}</span></div>
                <p className="mt-3 text-xs text-slate-500">Enrollment ID: {enrollment._id}</p>
                <p className="mt-2 text-xs text-slate-500">Enrolled on: {enrollment.createdAt ? new Date(enrollment.createdAt).toLocaleDateString("en-IN") : "Not available"}</p>
                {enrollment.status === "Active" && <button onClick={() => navigate(`/my-course/${enrollment._id}`)} className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700">Open course →</button>}
                {enrollment.status === "Pending" && <p className="mt-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-700">Your enrollment is awaiting payment verification.</p>}
              </article>
            ))}
          </div>
        )}

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h2 className="text-lg font-extrabold text-slate-900">My Profile</h2><p className="mt-1 text-sm text-slate-500">Your account information.</p></div><Link to="/profile" className="text-sm font-bold text-indigo-700 hover:text-indigo-900">Manage profile →</Link></div>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div><p className="text-xs text-slate-500">Full name</p><p className="mt-1 font-semibold text-slate-800">{user?.name || "Not available"}</p></div>
            <div><p className="text-xs text-slate-500">Email address</p><p className="mt-1 break-all font-semibold text-slate-800">{user?.email || "Not available"}</p></div>
            <div><p className="text-xs text-slate-500">Phone number</p><p className="mt-1 font-semibold text-slate-800">{user?.phone || "Not available"}</p></div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
