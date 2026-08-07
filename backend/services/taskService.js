import Task from "../models/Task.js";

export async function getAllTasks(search) {
  if (search) {
    return Task.find({ title: { $regex: search, $options: "i" } }).sort({ createdAt: -1 });
  }
  return Task.find().sort({ createdAt: -1 });
}

export async function getTaskById(id) {
  return Task.findById(id);
}

export async function createTask(data) {
  const task = new Task({
    title: data.title,
    description: data.description || "",
  });
  return task.save();
}

export async function updateTask(id, data) {
  return Task.findByIdAndUpdate(
    id,
    { title: data.title, description: data.description },
    { new: true, runValidators: true }
  );
}

export async function updateTaskStatus(id, completed) {
  return Task.findByIdAndUpdate(id, { completed }, { new: true });
}

export async function deleteTask(id) {
  return Task.findByIdAndDelete(id);
}
