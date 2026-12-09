
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Loading from "../components/Loading";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("vidyaoneToken");

        if (!token) {
          navigate("/login", {
            state: { redirectTo: "/dashboard" },
            replace: true,
          });
          return;
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [profileResponse, enrollmentResponse] = await Promise.all([
          fetch(`${process.env.REACT_APP_API_URL}/profile`, {
            headers,
          }),
          fetch(
            `${process.env.REACT_APP_API_URL}/enrollment/my-enrollments`,
            { headers }
          ),
        ]);

        const profileData = await profileResponse.json();
        const enrollmentData = await enrollmentResponse.json();

        if (!profileResponse.ok || !profileData.success) {
          throw new Error(
            profileData.message || "Unable to load profile."
          );
        }

        if (!enrollmentResponse.ok || !enrollmentData.success) {
          throw new Error(
            enrollmentData.message || "Unable to load enrollments."
          );
        }

        setUser(profileData.user);
        setEnrollments(enrollmentData.enrollments || []);

        localStorage.setItem(
          "vidyaoneUser",
          JSON.stringify(profileData.user)
        );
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

  const activeCourses = enrollments.filter(
    (item) => item.status === "Active"
  );

  const pendingCourses = enrollments.filter(
    (item) => item.status === "Pending"
  );

  if (loading) {
    return <Loading message="Loading your dashboard..." />;
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow">
          <p className="font-semibold text-red-600">{error}</p>

          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-800 to-indigo-700 px-4 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-blue-200">
              Welcome to VidyaOne
            </p>

            <h1 className="mt-2 text-3xl font-bold">
              Hello, {user?.name || "Student"} 👋
            </h1>

            <p className="mt-2 text-blue-100">
              Your learning journey continues here.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg border border-white/40 px-5 py-3 font-semibold transition hover:bg-white/10"
          >
            Logout
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Total Enrollments</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              {enrollments.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Active Courses</p>
            <h2 className="mt-3 text-3xl font-bold text-green-600">
              {activeCourses.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Pending Enrollments</p>
            <h2 className="mt-3 text-3xl font-bold text-orange-500">
              {pendingCourses.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Account</p>
            <h2 className="mt-3 text-xl font-bold text-blue-700">
              Student
            </h2>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              My Courses
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your enrolled courses and their current status.
            </p>
          </div>

          <Link
            to="/courses"
            className="rounded-lg bg-blue-700 px-5 py-3 text-center font-semibold text-white hover:bg-blue-800"
          >
            Explore More Courses
          </Link>
        </div>

        {enrollments.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <div className="text-5xl">📚</div>

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              No Courses Yet
            </h3>

            <p className="mt-2 text-gray-500">
              You haven't enrolled in any courses yet.
            </p>

            <Link
              to="/courses"
              className="mt-6 inline-block rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {enrollments.map((enrollment) => (
              <div
                key={enrollment._id}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-gray-900">
                    {enrollment.course?.title || enrollment.courseName}
                  </h3>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      enrollment.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : enrollment.status === "Pending"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {enrollment.status}
                  </span>
                </div>

                <p className="mt-3 text-sm text-gray-500">
                  Enrollment ID: {enrollment._id}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Enrolled on:{" "}
                  {enrollment.createdAt
                    ? new Date(enrollment.createdAt).toLocaleDateString(
                        "en-IN"
                      )
                    : "Not available"}
                </p>

                {enrollment.status === "Active" && (
                  <button
                    onClick={() =>
                      navigate(`/my-course/${enrollment._id}`)
                    }
                    className="mt-6 w-full rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
                  >
                    Open Course →
                  </button>
                )}

                {enrollment.status === "Pending" && (
                  <p className="mt-5 rounded-lg bg-orange-50 p-3 text-sm text-orange-700">
                    Your enrollment is awaiting payment verification.
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            My Profile
          </h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="mt-1 font-semibold text-gray-800">
                {user?.name || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email Address</p>
              <p className="mt-1 break-all font-semibold text-gray-800">
                {user?.email || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="mt-1 font-semibold text-gray-800">
                {user?.phone || "Not available"}
              </p>
            </div>
          </div>

          <Link
            to="/profile"
            className="mt-6 inline-block font-semibold text-blue-700 hover:underline"
          >
            Manage Profile →
          </Link>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
