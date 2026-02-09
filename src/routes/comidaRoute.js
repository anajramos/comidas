import express from 'express';
import * as controller from '../controllers/comidaController.js';

const router = express.Router();

router.get('/comidas', controller.getAll);

export default router;
