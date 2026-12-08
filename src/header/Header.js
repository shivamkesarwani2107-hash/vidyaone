
import { NavLink } from "react-router-dom";

function Header() {
  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Courses", path: "/courses" },
    { name: "Faculty", path: "/faculty" },
    { name: "Results", path: "/results" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">

        <NavLink to="/" className="text-2xl font-bold text-slate-900">
          Vidya<span className="text-indigo-600">One</span>
        </NavLink>

        <div className="flex flex-wrap items-center gap-5">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-indigo-600"
                    : "text-slate-600 hover:text-indigo-600"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <NavLink
            to="/login"
            className="text-sm font-semibold text-slate-700 hover:text-indigo-600"
          >
            Login
          </NavLink>

          <NavLink
            to="/join-now"
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
          >
            Join Now
          </NavLink>
        </div>

      </nav>
    </header>
  );
}

export default Header;
