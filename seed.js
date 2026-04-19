import "dotenv/config";
import mongoose from "mongoose";
import "./kambaz/users/model.js";
import "./kambaz/courses/model.js";
import "./kambaz/enrollments/model.js";
import "./kambaz/assignments/model.js";
import "./kambaz/quizzes/model.js";
import "./kambaz/quizzes/attempts/model.js";

import users from "./kambaz/database/users.js";
import courses from "./kambaz/database/courses.js";
import modules from "./kambaz/database/modules.js";
import enrollments from "./kambaz/database/enrollments.js";
import assignments from "./kambaz/database/assignments.js";
import quizzes from "./kambaz/database/quizzes.js";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";

async function seed() {
  await mongoose.connect(CONNECTION_STRING);
  console.log("Connected to MongoDB:", CONNECTION_STRING);

  const UserModel = mongoose.model("UserModel");
  const CourseModel = mongoose.model("CourseModel");
  const EnrollmentModel = mongoose.model("EnrollmentModel");
  const AssignmentModel = mongoose.model("AssignmentModel");
  const QuizModel = mongoose.model("QuizModel");
  const QuizAttemptModel = mongoose.model("QuizAttemptModel");

  // Drop existing data
  await UserModel.deleteMany({});
  await CourseModel.deleteMany({});
  await EnrollmentModel.deleteMany({});
  await AssignmentModel.deleteMany({});
  await QuizModel.deleteMany({});
  await QuizAttemptModel.deleteMany({});
  console.log("Cleared all existing data.");

  // Seed users
  await UserModel.insertMany(users);
  console.log(`Inserted ${users.length} users.`);

  // Restructure courses to embed modules
  const coursesWithModules = courses.map((course) => {
    const courseModules = modules
      .filter((m) => m.course === course._id)
      .map((m) => ({
        _id: m._id,
        name: m.name,
        description: m.description,
        lessons: (m.lessons || []).map((l) => ({
          _id: l._id,
          name: l.name,
          description: l.description,
        })),
      }));
    return { ...course, modules: courseModules };
  });

  await CourseModel.insertMany(coursesWithModules);
  console.log(
    `Inserted ${coursesWithModules.length} courses (with embedded modules).`
  );

  // Seed enrollments
  await EnrollmentModel.insertMany(enrollments);
  console.log(`Inserted ${enrollments.length} enrollments.`);

  // Seed assignments
  await AssignmentModel.insertMany(assignments);
  console.log(`Inserted ${assignments.length} assignments.`);

  // Seed quizzes
  await QuizModel.insertMany(quizzes);
  console.log(`Inserted ${quizzes.length} quizzes.`);

  console.log("\nSeed complete! You can now start the server.");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
