import { validationResult } from "express-validator";
import Task from "../models/Task.js";

export async function listTasks(req, res, next) {
  try {
    const { search, status, priority, category, sort = "createdAt" } = req.query;
    const filter = { user: req.userId };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    if (search) filter.$or = [{ title: { $regex: search, $options: "i" } }, { description: { $regex: search, $options: "i" } }];
    const sortMap = { createdAt: { createdAt: -1 }, dueDate: { dueDate: 1 }, priority: { priority: -1 }, title: { title: 1 } };
    const tasks = await Task.find(filter).sort(sortMap[sort] || sortMap.createdAt);
    res.json({ tasks });
  } catch (error) { next(error); }
}
export async function createTask(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const task = await Task.create({ ...req.body, user: req.userId });
    res.status(201).json({ task });
  } catch (error) { next(error); }
}
export async function updateTask(req, res, next) {
  try {
    const allowed = ["title", "description", "category", "priority", "status", "dueDate", "steps"];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.userId }, updates, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ task });
  } catch (error) { next(error); }
}
export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (error) { next(error); }
}
export async function taskStats(req, res, next) {
  try {
    const tasks = await Task.find({ user: req.userId }).select("status dueDate");
    const now = new Date();
    const stats = { total: tasks.length, todo: 0, inProgress: 0, completed: 0, overdue: 0 };
    for (const task of tasks) {
      if (task.status === "Todo") stats.todo++;
      if (task.status === "In Progress") stats.inProgress++;
      if (task.status === "Completed") stats.completed++;
      if (task.dueDate && task.dueDate < now && task.status !== "Completed") stats.overdue++;
    }
    stats.completionRate = stats.total ? Math.round(stats.completed / stats.total * 100) : 0;
    res.json({ stats });
  } catch (error) { next(error); }
}