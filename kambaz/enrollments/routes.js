import EnrollmentsDao from "./dao.js";

export default function EnrollmentsRoutes(app, db) {
  const dao = EnrollmentsDao(db);

  const findEnrollmentsForCurrentUser = (req, res) => {
    const currentUser = req.session.currentUser;
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    res.json(dao.findEnrollmentsForUser(currentUser._id));
  };

  const enrollCurrentUserInCourse = (req, res) => {
    const currentUser = req.session.currentUser;
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { courseId } = req.params;
    const enrollment = dao.enrollUserInCourse(currentUser._id, courseId);
    if (!enrollment) {
      res.status(400).json({ message: "User is already enrolled in this course" });
      return;
    }
    res.json(enrollment);
  };

  const unenrollCurrentUserFromCourse = (req, res) => {
    const currentUser = req.session.currentUser;
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { courseId } = req.params;
    const status = dao.unenrollUserFromCourse(currentUser._id, courseId);
    res.json(status);
  };

  app.get("/api/users/current/enrollments", findEnrollmentsForCurrentUser);
  app.post("/api/users/current/courses/:courseId/enrollment", enrollCurrentUserInCourse);
  app.delete(
    "/api/users/current/courses/:courseId/enrollment",
    unenrollCurrentUserFromCourse
  );
}
