import AssignmentsDao from "./dao.js";

export default function AssignmentsRoutes(app, db) {
  const dao = AssignmentsDao(db);

  const findAssignmentsForCourse = (req, res) => {
    const { courseId } = req.params;
    res.json(dao.findAssignmentsForCourse(courseId));
  };

  const findAssignmentById = (req, res) => {
    const { assignmentId } = req.params;
    const assignment = dao.findAssignmentById(assignmentId);
    if (!assignment) {
      res.sendStatus(404);
      return;
    }
    res.json(assignment);
  };

  const createAssignmentForCourse = (req, res) => {
    const { courseId } = req.params;
    const assignment = { ...req.body, course: courseId };
    res.json(dao.createAssignment(assignment));
  };

  const deleteAssignment = (req, res) => {
    const { assignmentId } = req.params;
    res.json(dao.deleteAssignment(assignmentId));
  };

  const updateAssignment = (req, res) => {
    const { assignmentId } = req.params;
    const updatedAssignment = dao.updateAssignment(assignmentId, req.body);
    if (!updatedAssignment) {
      res
        .status(404)
        .json({ message: `Unable to update assignment ${assignmentId}` });
      return;
    }
    res.json(updatedAssignment);
  };

  app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);
  app.get("/api/assignments/:assignmentId", findAssignmentById);
  app.put("/api/assignments/:assignmentId", updateAssignment);
  app.delete("/api/assignments/:assignmentId", deleteAssignment);
}
