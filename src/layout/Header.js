import { useState } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Courses", to: "/courses" },
  { label: "Faculty", to: "/faculty" },
  { label: "Results", to: "/results" },
  { label: "Contact", to: "/contact" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { key: locationKey } = useLocation();
  const navigate = useNavigate();

  // Reading the token during render keeps the header in sync when login/logout
  // navigates to another route in the same tab.
  const isLoggedIn = Boolean(localStorage.getItem("vidyaoneToken"));

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("vidyaoneToken");
    localStorage.removeItem("vidyaoneUser");
    closeMenu();
    navigate("/", { replace: true, state: { loggedOut: true } });
  };

  const navClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? "text-indigo-700" : "text-slate-600 hover:text-indigo-700"
    }`;

  return (
    <header data-route-key={locationKey} className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm shadow-slate-900/[0.03] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-black text-white shadow-lg shadow-indigo-600/20">V</span>
          <span>
            <span className="block text-xl font-extrabold tracking-tight text-slate-950">Vidya<span className="text-indigo-600">One</span></span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Learn · Practice · Achieve</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {isLoggedIn ? (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                    isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-700 hover:bg-slate-100"
                  }`}
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/ai-tutor"
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                    isActive ? "bg-indigo-50 text-indigo-700" : "text-indigo-700 hover:bg-indigo-50"
                  }`}
              >
                ✨ AI Tutor
              </NavLink>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
              >
                My Profile
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100">Log in</NavLink>
              <Link to="/join-now" className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700">Join now <span aria-hidden="true">↗</span></Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700 transition hover:bg-slate-50 lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={closeMenu} className={({ isActive }) =>
                `rounded-lg px-3 py-3 text-sm font-bold ${
                  isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
              {isLoggedIn ? (
                <>
                  <Link to="/dashboard" onClick={closeMenu} className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-700">Dashboard</Link>
                  <Link to="/ai-tutor" onClick={closeMenu} className="rounded-xl bg-indigo-600 px-4 py-3 text-center text-sm font-bold text-white">✨ AI Tutor</Link>
                  <Link to="/profile" onClick={closeMenu} className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-700">My Profile</Link>
                  <button type="button" onClick={handleLogout} className="rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-bold text-white hover:bg-rose-600">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={closeMenu} className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-700">Log in</Link>
                  <Link to="/join-now" onClick={closeMenu} className="rounded-xl bg-indigo-600 px-4 py-3 text-center text-sm font-bold text-white">Join now</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
