import express from "express";
import {register, login,forgotPassword,resetPassword,resetPasswordLink,getUser,updateProfile} from "../controllers/auth.controller.js";
import { authenticateJWT } from "../../shared/auth.middleware.js";

const router = express.Router();

router.post('/register', register);
router.post('/login', login);


//logout and password
/* router.post('logout',logout); */
router.post('/forgot-password',forgotPassword);
router.post('/reset-password/:token',resetPassword);
router.get('/reset-password/:token',resetPasswordLink);

//Manage profile
router.get('/profile',authenticateJWT,getUser);
router.put('/update-profile',authenticateJWT,updateProfile);

export default router;