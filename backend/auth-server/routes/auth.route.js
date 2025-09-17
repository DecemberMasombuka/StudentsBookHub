import express from "express";
import {register, login,forgotPassword,resetPassword,resetPasswordLink} from "../controllers/auth.controller.js";


const router = express.Router();

router.post('/register', register);
router.post('/login', login);


//logout and password
/* router.post('logout',logout); */
router.post('/forgot-password',forgotPassword);
router.post('/reset-password/:token',resetPassword);
router.get('/reset-password/:token',resetPasswordLink);

export default router;