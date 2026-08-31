import mongoose from 'mongoose';

const componentSchema = new mongoose.Schema({
  id: { type: String, required: true, trim: true },
  type: { type: String, required: true, trim: true },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  technology: { type: String, trim: true, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 500 },
  position: {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
  },
  configuration: { type: mongoose.Schema.Types.Mixed, default: {} },
}, { _id: false });

const connectionSchema = new mongoose.Schema({
  id: { type: String, required: true, trim: true },
  source: { type: String, required: true, trim: true },
  target: { type: String, required: true, trim: true },
  protocol: { type: String, trim: true, maxlength: 40 },
  label: { type: String, trim: true, maxlength: 120 },
}, { _id: false });

const projectSchema = new mongoose.Schema({
  ownerId: { type: String, required: true, index: true },
  teamId: { type: String, default: null, index: true },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 1000 },
  components: { type: [componentSchema], default: [] },
  connections: { type: [connectionSchema], default: [] },
  validationResults: {
    issues: { type: [mongoose.Schema.Types.Mixed], default: [] },
    summary: {
      errors: { type: Number, default: 0 },
      warnings: { type: Number, default: 0 },
      info: { type: Number, default: 0 },
    },
  },
  aiAnalysis: { type: mongoose.Schema.Types.Mixed, default: null },
}, { timestamps: true });

// Supports owner-scoped dashboard reads ordered by most recently updated.
projectSchema.index({ ownerId: 1, updatedAt: -1 });
projectSchema.index({ teamId: 1, updatedAt: -1 }, { sparse: true });

export default mongoose.models.Project || mongoose.model('Project', projectSchema);
