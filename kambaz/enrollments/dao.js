import { v4 as uuidv4 } from "uuid";

export default function EnrollmentsDao(db) {
  const findAllEnrollments = () => db.enrollments;

  const findEnrollmentsForUser = (userId) =>
    db.enrollments.filter((enrollment) => enrollment.user === userId);

  const isUserEnrolledInCourse = (userId, courseId) =>
    db.enrollments.some(
      (enrollment) => enrollment.user === userId && enrollment.course === courseId
    );

  const enrollUserInCourse = (userId, courseId) => {
    const alreadyEnrolled = isUserEnrolledInCourse(userId, courseId);
    if (alreadyEnrolled) {
      return null;
    }
    const enrollment = { _id: uuidv4(), user: userId, course: courseId };
    db.enrollments = [...db.enrollments, enrollment];
    return enrollment;
  };

  const unenrollUserFromCourse = (userId, courseId) => {
    const before = db.enrollments.length;
    db.enrollments = db.enrollments.filter(
      (enrollment) =>
        !(enrollment.user === userId && enrollment.course === courseId)
    );
    return { deleted: before !== db.enrollments.length };
  };

  return {
    findAllEnrollments,
    findEnrollmentsForUser,
    isUserEnrolledInCourse,
    enrollUserInCourse,
    unenrollUserFromCourse,
  };
}
