
import { useNavigate } from "react-router-dom";

function JoinCourseButton({ courseSlug, children = "Enroll Now" }) {
  const navigate = useNavigate();

  const handleJoin = () => {
    const token = localStorage.getItem("vidyaoneToken");

    if (!token) {
      navigate("/login", {
        state: {
          redirectTo: `/enrollment/${courseSlug}`,
        },
      });

      return;
    }

    navigate(`/enrollment/${courseSlug}`);
  };

  return (
    <button
      type="button"
      onClick={handleJoin}
      className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
    >
      {children}
    </button>
  );
}

export default JoinCourseButton;
