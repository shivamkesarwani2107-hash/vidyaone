
import { Routes, Route } from "react-router-dom";

import Home from "../frontend/home";
import About from "../frontend/About";
import Contact from "../frontend/Contact";
import Courses from "../frontend/Courses";
import CourseDetails from "../frontend/CourseDetails";
import Faculty from "../frontend/Faculty";
import Results from "../frontend/Results";

import Signup from "../frontend/Signup";
import Login from "../frontend/Login";
import JoinNow from "../frontend/JoinNow";

import Enrollment from "../frontend/Enrollment";
import Payment from "../frontend/Payment";
import PaymentSuccess from "../frontend/PaymentSuccess";

import Dashboard from "../frontend/Dashboard";
import Profile from "../frontend/Profile";
import CourseLearning from "../frontend/CourseLearning";
import NotFound from "../frontend/NotFound";

import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/courses/:slug" element={<CourseDetails />} />
      <Route path="/faculty" element={<Faculty />} />
      <Route path="/results" element={<Results />} />

      {/* Authentication */}
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/join-now" element={<JoinNow />} />

      {/* Enrollment */}
      <Route
        path="/enrollment/:slug"
        element={
          <ProtectedRoute>
            <Enrollment />
          </ProtectedRoute>
        }
      />

      {/* Payment */}
      <Route
        path="/payment"
        element={
          <ProtectedRoute>
            <Payment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/payment-success"
        element={
          <ProtectedRoute>
            <PaymentSuccess />
          </ProtectedRoute>
        }
      />

      {/* Student Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-course/:enrollmentId"
        element={
          <ProtectedRoute>
            <CourseLearning />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
