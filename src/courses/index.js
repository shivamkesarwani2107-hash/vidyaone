
import banking from "./banking";
import upsc from "./upsc";
import uppsc from "./uppsc";
import ssc from "./ssc";
import other from "./other";

const courses = [
  banking,
  upsc,
  uppsc,
  ssc,
  other,
];

export const getAllCourses = () => {
  return courses;
};

export const getCourseBySlug = (slug) => {
  return courses.find(
    (course) => course.slug === slug
  );
};

export default courses;
