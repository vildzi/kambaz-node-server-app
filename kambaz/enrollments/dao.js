import model from "./model.js";

export default function EnrollmentsDao(db) {
  const findCoursesForUser = async (userId) => {
    const enrollments = await model.find({ user: userId }).populate("course");
    return enrollments.map((enrollment) => enrollment.course).filter(Boolean);
  };

  const findUsersForCourse = async (courseId) => {
    const enrollments = await model.find({ course: courseId }).populate("user");
    return enrollments.map((enrollment) => enrollment.user).filter(Boolean);
  };

  const findEnrollmentsForUser = (userId) => model.find({ user: userId });

  const findAllEnrollments = () => model.find();

  const isUserEnrolledInCourse = (userId, courseId) =>
    model.findOne({ user: userId, course: courseId });

  const enrollUserInCourse = (userId, courseId) => {
    return model.create({
      user: userId,
      course: courseId,
      _id: `${userId}-${courseId}`,
    });
  };

  const unenrollUserFromCourse = (user, course) => {
    return model.deleteOne({ user, course });
  };

  const unenrollAllUsersFromCourse = (courseId) => {
    return model.deleteMany({ course: courseId });
  };

  return {
    findCoursesForUser,
    findUsersForCourse,
    findEnrollmentsForUser,
    findAllEnrollments,
    isUserEnrolledInCourse,
    enrollUserInCourse,
    unenrollUserFromCourse,
    unenrollAllUsersFromCourse,
  };
}
