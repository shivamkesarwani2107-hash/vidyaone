import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.8fr] lg:px-10">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500 text-lg font-black text-white">V</span>
            <span className="text-xl font-extrabold tracking-tight text-slate-950">VidyaOne</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
            Learn with clarity, prepare with purpose and keep moving towards the future you want.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">Explore</h2>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <Link className="transition hover:text-white" to="/about">About us</Link>
            <Link className="transition hover:text-white" to="/courses">Courses</Link>
            <Link className="transition hover:text-white" to="/faculty">Faculty</Link>
            <Link className="transition hover:text-white" to="/results">Results</Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">Get started</h2>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <Link className="transition hover:text-white" to="/join-now">Join VidyaOne</Link>
            <Link className="transition hover:text-white" to="/login">Student login</Link>
            <Link className="transition hover:text-white" to="/contact">Contact us</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-slate-500 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>© {new Date().getFullYear()} VidyaOne. All rights reserved.</p>
          <p>Learn Today. Lead Tomorrow.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
