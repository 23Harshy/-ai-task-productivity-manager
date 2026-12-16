import { generateTaskHelp } from "../services/ai.service.js";
export async function taskAssist(req, res, next) {
  try {
    const { title, description, mode } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: "Task title is required" });
    if (!["breakdown", "description"].includes(mode)) return res.status(400).json({ message: "Mode must be breakdown or description" });
    res.json(await generateTaskHelp({ title: title.trim(), description, mode }));
  } catch (error) { next(error); }
}