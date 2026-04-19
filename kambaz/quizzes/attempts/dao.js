import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

function gradeAnswer(question, submitted) {
  const pts = question.points || 0;
  if (!submitted) {
    return { correct: false, pointsEarned: 0 };
  }
  if (question.type === "MULTIPLE_CHOICE") {
    const correctIds = (question.choices || [])
      .filter((c) => c.correct)
      .map((c) => c._id)
      .sort();
    const submittedIds = [...(submitted.selectedChoiceIds || [])].sort();
    const isCorrect =
      correctIds.length === submittedIds.length &&
      correctIds.every((id, i) => id === submittedIds[i]);
    return { correct: isCorrect, pointsEarned: isCorrect ? pts : 0 };
  }
  if (question.type === "TRUE_FALSE") {
    const isCorrect =
      typeof submitted.booleanAnswer === "boolean" &&
      submitted.booleanAnswer === !!question.correctAnswer;
    return { correct: isCorrect, pointsEarned: isCorrect ? pts : 0 };
  }
  if (question.type === "FILL_IN_BLANK") {
    const submittedText = String(submitted.textAnswer || "")
      .trim()
      .toLowerCase();
    const matches = (question.blanks || []).some(
      (b) => String(b).trim().toLowerCase() === submittedText
    );
    return { correct: matches, pointsEarned: matches ? pts : 0 };
  }
  return { correct: false, pointsEarned: 0 };
}

export default function QuizAttemptsDao() {
  const createAttempt = async ({ user, quiz, answers }) => {
    const questionsById = new Map(quiz.questions.map((q) => [q._id, q]));
    let score = 0;
    let totalPoints = 0;
    const gradedAnswers = (answers || []).map((submitted) => {
      const q = questionsById.get(submitted.questionId);
      if (!q) {
        return {
          questionId: submitted.questionId,
          type: submitted.type,
          selectedChoiceIds: submitted.selectedChoiceIds || [],
          booleanAnswer: submitted.booleanAnswer,
          textAnswer: submitted.textAnswer,
          correct: false,
          pointsEarned: 0,
        };
      }
      const graded = gradeAnswer(q, submitted);
      score += graded.pointsEarned;
      totalPoints += q.points || 0;
      return {
        questionId: submitted.questionId,
        type: q.type,
        selectedChoiceIds: submitted.selectedChoiceIds || [],
        booleanAnswer: submitted.booleanAnswer,
        textAnswer: submitted.textAnswer,
        correct: graded.correct,
        pointsEarned: graded.pointsEarned,
      };
    });

    // ensure totalPoints reflects entire quiz, not only answered questions
    totalPoints = quiz.questions.reduce((sum, q) => sum + (q.points || 0), 0);

    const previous = await model.find({ user, quiz: quiz._id });
    const attemptNumber = previous.length + 1;

    const attempt = {
      _id: uuidv4(),
      user,
      quiz: quiz._id,
      course: quiz.course,
      attemptNumber,
      score,
      totalPoints,
      answers: gradedAnswers,
      submittedAt: new Date(),
    };
    return model.create(attempt);
  };

  const findLatestAttemptForUser = (userId, quizId) =>
    model
      .findOne({ user: userId, quiz: quizId })
      .sort({ attemptNumber: -1 });

  const findAttemptsForUser = (userId, quizId) =>
    model.find({ user: userId, quiz: quizId }).sort({ attemptNumber: 1 });

  const countAttemptsForUser = (userId, quizId) =>
    model.countDocuments({ user: userId, quiz: quizId });

  return {
    createAttempt,
    findLatestAttemptForUser,
    findAttemptsForUser,
    countAttemptsForUser,
  };
}
