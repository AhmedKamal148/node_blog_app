import { Router } from 'express';
import BlogController from '../Http/Controllers/BlogController.js';

const router = Router();



router.get('', BlogController.index);
router.get('/:id', BlogController.show);
router.post('', BlogController.store);
router.put('/:id', BlogController.update);
router.delete('/:id', BlogController.destroy);

export default router;




