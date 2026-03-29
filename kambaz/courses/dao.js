import { v4 as uuidv4 } from "uuid";

export default function CoursesDao(db) {
  const findAllCourses = () => db.courses;

  const findCourseById = (courseId) =>
    db.courses.find((course) => course._id === courseId);

  const findCoursesForEnrolledUser = (userId) =>
    db.courses.filter((course) =>
      db.enrollments.some(
        (enrollment) => enrollment.user === userId && enrollment.course === course._id
      )
    );

  const createCourse = (course) => {
    const newCourse = {
      _id: uuidv4(),
      name: "New Course",
      number: "CS0000",
      startDate: "2026-01-01",
      endDate: "2026-12-31",
      department: "CS",
      credits: 4,
      description: "",
      image: "/images/default-course.jpg",
      ...course,
    };
    db.courses = [...db.courses, newCourse];
    return newCourse;
  };

  const deleteCourse = (courseId) => {
    db.courses = db.courses.filter((course) => course._id !== courseId);
    db.enrollments = db.enrollments.filter(
      (enrollment) => enrollment.course !== courseId
    );
    db.modules = db.modules.filter((module) => module.course !== courseId);
    db.assignments = db.assignments.filter(
      (assignment) => assignment.course !== courseId
    );
    return { deleted: true };
  };

  const updateCourse = (courseId, courseUpdates) => {
    const course = findCourseById(courseId);
    if (!course) {
      return null;
    }
    Object.assign(course, courseUpdates, { _id: courseId });
    return course;
  };

  return {
    findAllCourses,
    findCourseById,
    findCoursesForEnrolledUser,
    createCourse,
    deleteCourse,
    updateCourse,
  };
}
