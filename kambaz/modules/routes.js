import ModulesDao from "./dao.js";

export default function ModulesRoutes(app, db) {
  const dao = ModulesDao(db);

  const findModulesForCourse = (req, res) => {
    const { courseId } = req.params;
    res.json(dao.findModulesForCourse(courseId));
  };

  const createModuleForCourse = (req, res) => {
    const { courseId } = req.params;
    const moduleData = { ...req.body, course: courseId };
    const newModule = dao.createModule(moduleData);
    res.json(newModule);
  };

  const deleteModule = (req, res) => {
    const { moduleId } = req.params;
    res.json(dao.deleteModule(moduleId));
  };

  const updateModule = (req, res) => {
    const { moduleId } = req.params;
    const updatedModule = dao.updateModule(moduleId, req.body);
    if (!updatedModule) {
      res.status(404).json({ message: `Unable to update module ${moduleId}` });
      return;
    }
    res.json(updatedModule);
  };

  app.get("/api/courses/:courseId/modules", findModulesForCourse);
  app.post("/api/courses/:courseId/modules", createModuleForCourse);
  app.delete("/api/modules/:moduleId", deleteModule);
  app.put("/api/modules/:moduleId", updateModule);
}
