import { v4 as uuidv4 } from "uuid";

export default function ModulesDao(db) {
  const findModulesForCourse = (courseId) =>
    db.modules.filter((moduleItem) => moduleItem.course === courseId);

  const findModuleById = (moduleId) =>
    db.modules.find((moduleItem) => moduleItem._id === moduleId);

  const createModule = (moduleData) => {
    const newModule = {
      _id: uuidv4(),
      name: "New Module",
      description: "",
      ...moduleData,
    };
    db.modules = [...db.modules, newModule];
    return newModule;
  };

  const deleteModule = (moduleId) => {
    db.modules = db.modules.filter((moduleItem) => moduleItem._id !== moduleId);
    return { deleted: true };
  };

  const updateModule = (moduleId, moduleUpdates) => {
    const moduleItem = findModuleById(moduleId);
    if (!moduleItem) {
      return null;
    }
    Object.assign(moduleItem, moduleUpdates, { _id: moduleId });
    return moduleItem;
  };

  return {
    findModulesForCourse,
    findModuleById,
    createModule,
    deleteModule,
    updateModule,
  };
}
