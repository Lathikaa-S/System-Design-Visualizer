import Project from '../models/Project.js';
import AppError from '../errors/AppError.js';

export function createProjectService(ProjectModel = Project) {
  const notFound = () => new AppError(404, 'Project not found.');
  return {
    createProject: (ownerId, data) => ProjectModel.create({ ...data, ownerId }),
    listProjects: (ownerId) => ProjectModel.find({ ownerId }).sort({ updatedAt: -1 }).lean(),
    async getProject(ownerId, id) {
      const project = await ProjectModel.findOne({ _id: id, ownerId }).lean();
      if (!project) throw notFound();
      return project;
    },
    async updateProject(ownerId, id, data) {
      const project = await ProjectModel.findOneAndUpdate({ _id: id, ownerId }, data, { new: true, runValidators: true }).lean();
      if (!project) throw notFound();
      return project;
    },
    async deleteProject(ownerId, id) {
      if (!await ProjectModel.findOneAndDelete({ _id: id, ownerId })) throw notFound();
    },
    async saveValidation(ownerId, id, validationResults) {
      const project = await ProjectModel.findOneAndUpdate({ _id: id, ownerId }, { validationResults }, { new: true }).lean();
      if (!project) throw notFound();
      return project;
    },
    async saveAnalysis(ownerId, id, aiAnalysis) {
      const project = await ProjectModel.findOneAndUpdate({ _id: id, ownerId }, { aiAnalysis }, { new: true }).lean();
      if (!project) throw notFound();
      return project;
    },
    architectureStats(ownerId) {
      return ProjectModel.aggregate([
        { $match: { ownerId } },
        { $project: { componentCount: { $size: '$components' }, connectionCount: { $size: '$connections' } } },
        { $group: { _id: null, projects: { $sum: 1 }, components: { $sum: '$componentCount' }, connections: { $sum: '$connectionCount' }, averageComponents: { $avg: '$componentCount' } } },
        { $project: { _id: 0, projects: 1, components: 1, connections: 1, averageComponents: { $round: ['$averageComponents', 1] } } },
      ]).then(([stats]) => stats || { projects: 0, components: 0, connections: 0, averageComponents: 0 });
    },
  };
}

const service = createProjectService();
export const { createProject, listProjects, getProject, updateProject, deleteProject, saveValidation, saveAnalysis, architectureStats } = service;
