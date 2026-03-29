import { v4 as uuidv4 } from "uuid";

export default function AssignmentsDao(db) {
  const findAssignmentsForCourse = (courseId) =>
    db.assignments.filter((assignment) => assignment.course === courseId);

  const findAssignmentById = (assignmentId) =>
    db.assignments.find((assignment) => assignment._id === assignmentId);

  const createAssignment = (assignment) => {
    const newAssignment = {
      _id: uuidv4(),
      title: "New Assignment",
      description: "",
      points: 100,
      due: "2026-12-31",
      availableFrom: "2026-01-01",
      availableUntil: "2026-12-31",
      ...assignment,
    };
    db.assignments = [...db.assignments, newAssignment];
    return newAssignment;
  };

  const deleteAssignment = (assignmentId) => {
    db.assignments = db.assignments.filter(
      (assignment) => assignment._id !== assignmentId
    );
    return { deleted: true };
  };

  const updateAssignment = (assignmentId, assignmentUpdates) => {
    const assignment = findAssignmentById(assignmentId);
    if (!assignment) {
      return null;
    }
    Object.assign(assignment, assignmentUpdates, { _id: assignmentId });
    return assignment;
  };

  return {
    findAssignmentsForCourse,
    findAssignmentById,
    createAssignment,
    deleteAssignment,
    updateAssignment,
  };
}
