function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-semibold text-slate-800">VidyaOne</span>
          {" "}— Learn Today. Lead Tomorrow.
        </p>
        <p>© {new Date().getFullYear()} VidyaOne. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
