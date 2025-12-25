import express from 'express';
import { createuser } from '../controllers/userController.mjs';
const router = express.Router();
router.get('/', (req, res) => {
    res.send({status: "OK", message: "API is running"});
});


router.post('/registration', createuser);
export default router;