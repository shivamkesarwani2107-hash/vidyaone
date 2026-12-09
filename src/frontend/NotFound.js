
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="max-w-lg text-center">
        <h1 className="text-8xl font-extrabold text-blue-700">
          404
        </h1>

        <h2 className="mt-5 text-3xl font-bold text-gray-900">
          Page Not Found
        </h2>

        <p className="mt-3 text-gray-500">
          Sorry! The page you are looking for does not exist
          or may have been moved.
        </p>

        <Link
          to="/"
          className="mt-8 inline-block rounded-xl bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
