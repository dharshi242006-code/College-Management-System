
import express from 'express';

import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} from '../controllers/studentcontrollers.js';

const router = express.Router();

router.post('/', createStudent);
router.post('/add', createStudent); // kept for backward compatibility
router.get('/', getStudents);
router.get('/:id', getStudentById);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

export default router;
