import {Router} from 'express';
import UserController from '../Http/Controllers/UserController.js';

const router = Router();


router.patch("/update/:id", UserController.update);


export default router;




