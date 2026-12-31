import express from 'express';
import {
  createTask,
  deleteTask,
  getTasks,
  updateTaskCompleted,
  updateTaskTitle,
} from '../controllers/taskController.js';

const router = express.Router();

router.get('/', getTasks);
router.post('/', createTask);
router.put('/:id', updateTaskTitle);
router.patch('/:id', updateTaskCompleted);
router.delete('/:id', deleteTask);

export default router;
