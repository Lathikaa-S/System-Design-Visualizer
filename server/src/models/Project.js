import mongoose from 'mongoose';
const componentSchema = new mongoose.Schema({ id:String,type:String,name:String,technology:String,description:String,position:{x:Number,y:Number},configuration:mongoose.Schema.Types.Mixed },{_id:false});
const connectionSchema = new mongoose.Schema({id:String,source:String,target:String,protocol:String,label:String},{_id:false});
export default mongoose.model('Project',new mongoose.Schema({ownerId:{type:String,required:true,index:true},name:{type:String,required:true},description:String,components:[componentSchema],connections:[connectionSchema],validationResults:{issues:[mongoose.Schema.Types.Mixed],summary:{errors:Number,warnings:Number,info:Number}},aiAnalysis:mongoose.Schema.Types.Mixed},{timestamps:true}));
