import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export default function CoursesDao(db) {
  const findAllCourses = () =>
    model.find({}, { name: 1, description: 1, number: 1, image: 1 });

  const findCourseById = (courseId) => model.findById(courseId);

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
    return model.create(newCourse);
  };

  const deleteCourse = (courseId) => model.deleteOne({ _id: courseId });

  const updateCourse = (courseId, courseUpdates) =>
    model.updateOne({ _id: courseId }, { $set: courseUpdates });

  return {
    findAllCourses,
    findCourseById,
    createCourse,
    deleteCourse,
    updateCourse,
  };
}
