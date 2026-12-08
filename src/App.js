
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./frontend/home";
import Header from "./header/Header";
import About from "./header/About";
import Courses from "./header/Courses";
import Faculty from "./header/Faculty";
import Results from "./header/Results";
import Contact from "./header/Contact";
import Login from "./header/Login";
import JoinNow from "./header/JoinNow";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold">
            Vidya<span className="text-indigo-400">One</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Learn Today. Lead Tomorrow.
          </p>
        </div>

        <p className="text-slate-400 text-sm self-center">
          © {new Date().getFullYear()} VidyaOne. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-slate-900">404</h1>
      <p className="text-slate-500 mt-3">Page not found.</p>
      <a href="/" className="text-indigo-600 font-semibold mt-5">
        Back to Home
      </a>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">

        <Header />

        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/results" element={<Results />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/join-now" element={<JoinNow />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
