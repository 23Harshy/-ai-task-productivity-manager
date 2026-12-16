import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 2000, default: "" },
  category: { type: String, trim: true, maxlength: 40, default: "General" },
  priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  status: { type: String, enum: ["Todo", "In Progress", "Completed"], default: "Todo" },
  dueDate: { type: Date, default: null },
  steps: [{ type: String, trim: true }]
}, { timestamps: true });
taskSchema.index({ user: 1, createdAt: -1 });
export default mongoose.model("Task", taskSchema);