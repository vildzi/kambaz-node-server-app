import mongoose from "mongoose";
const assignmentSchema = new mongoose.Schema(
  {
    _id: String,
    course: String,
    name: String,
    description: String,
    points: Number,
    assignmentGroup: String,
    displayGradeAs: String,
    submissionType: String,
    onlineEntryOptions: {
      textEntry: Boolean,
      websiteUrl: Boolean,
      mediaRecordings: Boolean,
      studentAnnotation: Boolean,
      fileUploads: Boolean,
    },
    assignTo: String,
    dueDate: String,
    availableFrom: String,
    availableUntil: String,
  },
  { collection: "assignments" }
);
export default assignmentSchema;
