import Task from '../models/Task.js';
import mongoose from 'mongoose';

function isValidTaskId(id) {
  return mongoose.isValidObjectId(id);
}

export async function getTasks(request, response) {
  try {
    const tasks = await Task.find();
    return response.json(tasks);
  } catch {
    return response.status(500).json({ message: 'Could not load tasks.' });
  }
}

export async function createTask(request, response) {
  const title =
    typeof request.body?.title === 'string' ? request.body.title.trim() : '';

  if (!title) {
    return response.status(400).json({ message: 'A task title is required.' });
  }

  const { completed } = request.body;

  if (completed !== undefined && typeof completed !== 'boolean') {
    return response
      .status(400)
      .json({ message: 'The completed field must be true or false.' });
  }

  try {
    const task = await Task.create({ title, completed });
    return response.status(201).json(task);
  } catch {
    return response.status(500).json({ message: 'Could not create task.' });
  }
}

export async function updateTaskTitle(request, response) {
  const { id } = request.params;
  const title =
    typeof request.body?.title === 'string' ? request.body.title.trim() : '';

  if (!isValidTaskId(id)) {
    return response.status(400).json({ message: 'Invalid task ID.' });
  }

  if (!title) {
    return response.status(400).json({ message: 'A task title is required.' });
  }

  try {
    const task = await Task.findByIdAndUpdate(
      id,
      { title },
      { new: true, runValidators: true },
    );

    if (!task) {
      return response.status(404).json({ message: 'Task not found.' });
    }

    return response.json(task);
  } catch {
    return response.status(500).json({ message: 'Could not update task title.' });
  }
}

export async function updateTaskCompleted(request, response) {
  const { id } = request.params;
  const { completed } = request.body ?? {};

  if (!isValidTaskId(id)) {
    return response.status(400).json({ message: 'Invalid task ID.' });
  }

  if (typeof completed !== 'boolean') {
    return response
      .status(400)
      .json({ message: 'The completed field must be true or false.' });
  }

  try {
    const task = await Task.findByIdAndUpdate(
      id,
      { completed },
      { new: true, runValidators: true },
    );

    if (!task) {
      return response.status(404).json({ message: 'Task not found.' });
    }

    return response.json(task);
  } catch {
    return response
      .status(500)
      .json({ message: 'Could not update task status.' });
  }
}

export async function deleteTask(request, response) {
  const { id } = request.params;

  if (!isValidTaskId(id)) {
    return response.status(400).json({ message: 'Invalid task ID.' });
  }

  try {
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return response.status(404).json({ message: 'Task not found.' });
    }

    return response.json({ message: 'Task deleted successfully.' });
  } catch {
    return response.status(500).json({ message: 'Could not delete task.' });
  }
}
