
import express from 'express';

import {
    createParent,
    getParents,
    getParentById,
    updateParent,
    deleteParent
} from '../controllers/ParentsController.js';

const router = express.Router();

router.post('/', createParent);
router.get('/', getParents);
router.get('/:id', getParentById);
router.put('/:id', updateParent);
router.delete('/:id', deleteParent);

export default router;
