import QuizAttemptsDao from "./dao.js";
import QuizzesDao from "../dao.js";

export default function QuizAttemptsRoutes(app) {
  const attemptsDao = QuizAttemptsDao();
  const quizzesDao = QuizzesDao();

  const submitAttempt = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session.currentUser;
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const quiz = await quizzesDao.findQuizById(quizId);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }
    const attempt = await attemptsDao.createAttempt({
      user: currentUser._id,
      quiz,
      answers: req.body.answers || [],
    });
    res.json(attempt);
  };

  const getLatestAttempt = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session.currentUser;
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempt = await attemptsDao.findLatestAttemptForUser(
      currentUser._id,
      quizId
    );
    if (!attempt) {
      res.json(null);
      return;
    }
    res.json(attempt);
  };

  const getAttemptsSummary = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session.currentUser;
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await attemptsDao.findAttemptsForUser(
      currentUser._id,
      quizId
    );
    res.json(attempts);
  };

  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/quizzes/:quizId/attempts/current", getLatestAttempt);
  app.get("/api/quizzes/:quizId/attempts", getAttemptsSummary);
}
