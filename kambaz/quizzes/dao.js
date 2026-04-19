import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export default function QuizzesDao() {
  const findQuizzesForCourse = (courseId, { publishedOnly = false } = {}) => {
    const filter = { course: courseId };
    if (publishedOnly) filter.published = true;
    return model.find(filter);
  };

  const findQuizById = (quizId) => model.findById(quizId);

  const createQuiz = (quiz) => {
    const newQuiz = {
      _id: uuidv4(),
      title: "New Quiz",
      description: "",
      quizType: "Graded Quiz",
      assignmentGroup: "QUIZZES",
      shuffleAnswers: true,
      timeLimitEnabled: true,
      timeLimit: 20,
      multipleAttempts: false,
      howManyAttempts: 1,
      showCorrectAnswers: "Immediately",
      accessCode: "",
      oneQuestionAtATime: true,
      webcamRequired: false,
      lockQuestionsAfterAnswering: false,
      dueDate: "",
      availableDate: "",
      untilDate: "",
      published: false,
      questions: [],
      ...quiz,
    };
    return model.create(newQuiz);
  };

  const deleteQuiz = (quizId) => model.deleteOne({ _id: quizId });

  const updateQuiz = (quizId, quizUpdates) =>
    model.updateOne({ _id: quizId }, { $set: quizUpdates });

  const addQuestion = async (quizId, question) => {
    const newQuestion = {
      _id: uuidv4(),
      type: "MULTIPLE_CHOICE",
      title: "New Question",
      questionHtml: "",
      points: 1,
      choices: [],
      correctAnswer: true,
      blanks: [],
      ...question,
    };
    await model.updateOne(
      { _id: quizId },
      { $push: { questions: newQuestion } }
    );
    return newQuestion;
  };

  const updateQuestion = (quizId, questionId, questionUpdates) => {
    const setFields = {};
    Object.entries(questionUpdates).forEach(([key, value]) => {
      setFields[`questions.$.${key}`] = value;
    });
    return model.updateOne(
      { _id: quizId, "questions._id": questionId },
      { $set: setFields }
    );
  };

  const deleteQuestion = (quizId, questionId) =>
    model.updateOne(
      { _id: quizId },
      { $pull: { questions: { _id: questionId } } }
    );

  return {
    findQuizzesForCourse,
    findQuizById,
    createQuiz,
    deleteQuiz,
    updateQuiz,
    addQuestion,
    updateQuestion,
    deleteQuestion,
  };
}
