
const { randomUUID } = require("node:crypto");
const tasks = require("../data/tasks");

const createTask = (req, res) => {
  const {
    title,
    description,
    priority = "medium",
    status = "todo",
    assigneeId = null,
    projectId = null
  } = req.body || {};

  // Basic title validation
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      message: "Task title is required"
    });
  }

  const now = new Date().toISOString();

  const newTask = {
    id: randomUUID(),
    title: title.trim(),
    description: description ?? "",
    status,
    priority,
    assigneeId,
    projectId,
    createdAt: now,
    updatedAt: now
  };

  tasks.push(newTask);

  return res.status(201).json({
    message: "Task created successfully",
    task: newTask
  });
};


const getAllTasks = (req, res) => {
  res.status(200).json({
    message: "Tasks retrieved successfully",
    count: tasks.length,
    tasks: tasks
  });
};


const getTaskById = (req, res) => {
  const { id } = req.params;

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  return res.status(200).json({
    message: "Task retrieved successfully",
    task
  });
};


const updateTask = (req, res) => {
  const { id } = req.params;

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  const {
    title,
    description,
    status,
    priority,
    assigneeId,
    projectId
  } = req.body || {};

  // If title is sent, it must be valid
  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    return res.status(400).json({
      message: "Task title must be a non-empty string"
    });
  }

  // Update only the fields that were sent
  if (title !== undefined) task.title = title.trim();
  if (description !== undefined) task.description = description;
  if (status !== undefined) task.status = status;
  if (priority !== undefined) task.priority = priority;
  if (assigneeId !== undefined) task.assigneeId = assigneeId;
  if (projectId !== undefined) task.projectId = projectId;

  task.updatedAt = new Date().toISOString();

  return res.status(200).json({
    message: "Task updated successfully",
    task
  });
};


const deleteTask = (req, res) => {
  const { id } = req.params;

  const taskIndex = tasks.findIndex(
    (task) => task.id === id
  );

  if (taskIndex === -1) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  tasks.splice(taskIndex, 1);

  return res.status(204).send();
};




module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
};
