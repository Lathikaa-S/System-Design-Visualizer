import Project from '../models/Project.js'; import AppError from '../errors/AppError.js';
export const createProject=(ownerId,data)=>Project.create({...data,ownerId});
export const listProjects=(ownerId)=>Project.find({ownerId}).sort({updatedAt:-1}).lean();
export async function getProject(ownerId,id){const p=await Project.findOne({_id:id,ownerId}).lean();if(!p)throw new AppError(404,'Project not found.');return p;}
export async function updateProject(ownerId,id,data){const p=await Project.findOneAndUpdate({_id:id,ownerId},data,{new:true,runValidators:true}).lean();if(!p)throw new AppError(404,'Project not found.');return p;}
export async function deleteProject(ownerId,id){const p=await Project.findOneAndDelete({_id:id,ownerId});if(!p)throw new AppError(404,'Project not found.');}
export async function saveValidation(ownerId,id,validationResults){const p=await Project.findOneAndUpdate({_id:id,ownerId},{validationResults},{new:true}).lean();if(!p)throw new AppError(404,'Project not found.');return p;}
export async function saveAnalysis(ownerId,id,aiAnalysis){const p=await Project.findOneAndUpdate({_id:id,ownerId},{aiAnalysis},{new:true}).lean();if(!p)throw new AppError(404,'Project not found.');return p;}
