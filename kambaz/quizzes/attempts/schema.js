import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    questionId: String,
    type: String,
    selectedChoiceIds: [String],
    booleanAnswer: Boolean,
    textAnswer: String,
    correct: Boolean,
    pointsEarned: Number,
  },
  { _id: false }
);

const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    user: String,
    quiz: String,
    course: String,
    attemptNumber: Number,
    score: Number,
    totalPoints: Number,
    answers: [answerSchema],
    submittedAt: { type: Date, default: Date.now },
  },
  { collection: "quizAttempts" }
);

export default attemptSchema;
