import authDAO from "../dao/auth.DAO.js"
import dotenv from "dotenv";
dotenv.config();
import { getdbPool } from "../../helpers/dbpool.js";
import { sendEmail } from "../../helpers/sendEmail.js";
import bycrypt from "bcrypt";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { authorizationCheck } from "../../helpers/auth.validation.js";




const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;
const JWT_EXPIRATION = '2h';
const dbPoolName = 'dbPoolAuth';

const rootPath = "C:/Users/Deezy/Documents/Projects/WebDev/FullStack-Projects/Campus-Textbooks/StudentsBookHub/frontend/pages"


//register
export const register = async (req,res) =>{

    try {
        //getdbpool
         const dbPoolAuth  = getdbPool(req,dbPoolName);
       
        const {username,email,password,confirmPassword,phoneNumber,campusLocation} = req.body;
        //validation
        if(!username){ return res.status(400).json({error:"Username is required"})};
        if(!password){ return res.status(400).json({error:"Password is required"})};
        if(!email){ return res.status(400).json({error:"email is required"})};
        if(!phoneNumber){ return res.status(400).json({error:"Phone nmber is required"})};
        if(!campusLocation){ return res.status(400).json({error:"Campus location is required"})};
        if(confirmPassword  !==  password){ return res.status(400).json({error:"Passwords do not match"})};
         
        //Hash passworrd
        const salt = await bycrypt.genSalt(10);
        const hashedPassword = await bycrypt.hash(password,salt);
        
        //Query the database
        const userInsertId = await authDAO.registerDAO(dbPoolAuth,username,email,hashedPassword,phoneNumber,campusLocation);
        //check for successful insertion
        if(userInsertId){
            
            //create payload and token
            const payload = {
                userId : userInsertId,
            };

            const token = jwt.sign(payload,JWT_SECRET_KEY,{expiresIn: JWT_EXPIRATION});

            res.status(201).json({message: "Registration successful!",token: token})
        }

    } catch (error) {
        console.error(`Registration error ${error}`);
        res.status(500).json({error : error.message || "Server error during registration"})
    }
}


//login
export const login = async (req,res) =>{

    try {
        //getdbpool
         const dbPoolAuth  = getdbPool(req,dbPoolName);
        const  {username,password} = req.body;

        //validation
        if(!username || !password){ return res.status(400).json({error:"Username/password is required"})};
         
        const user = await authDAO.loginDAO(dbPoolAuth,username);
        //console.log(user);
        if(!user){
            return res.status(401).json({ message: "Invalid credentials" });
        }

       const isMatch = await bycrypt.compare(req.body.password,user.password_hash);
       if(!isMatch){
        return res.status(401).json({message: 'Invalid credentials'});
       }
       if(isMatch){

        const token = jwt.sign({
            userId : user.user_id,
            username : user.username
        },JWT_SECRET_KEY,{expiresIn: JWT_EXPIRATION});

        res.status(201).json({message: "Login successful!",token: token})
       }


    } catch (error) {
        console.error(`Login error ${error}`);
        res.status(500).json({error : error.message || "Server error during login"})
    }
}


//forgot password
export const forgotPassword = async(req,res) =>{
    try {
            //getdbpool
            const dbPoolAuth  = getdbPool(req,dbPoolName);
            const  {email} = req.body;
            
            let hashedToken = "";
            let expiry = "";

            //validation
            if(!email){ return res.status(400).json({error:"email/password is required"})};

            const user = await authDAO.forgotPasswordDAO(dbPoolAuth,email);
            
            if(!user){
                return res.status(401).json({message: 'email not found, No user with that email'}); 
            }


            //Genrate token
            const  resetToken = crypto.randomUUID().toString('hex');
            hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
            expiry = Date.now() + 15 * 60 * 1000;  //15 min

            //store the token and expiry time in db
            await authDAO.forgotPasswordDAO(dbPoolAuth,email,hashedToken,expiry);

            const resetLink = `http://localhost:5000/api/v1/auth/reset-password/${resetToken}`;

            await sendEmail({
                to:"james.nyauza97@gmail.com",
                subject : "Password Reset Request",
                text : `Click here to reset your password : ${resetLink}`,
                html : `<p>Click <a href ="${resetLink}">here</a> to reset your password</p>`
            })
            //const resetLink = `http://localhost:5000/api/v1/auth/reset-password/${resetToken}`;

           
            res.status(201).json({message: "Password reset link sent to your email", resetLink});

        
    } catch (error) {
        console.error(`Forgot password error ${error}`);
        res.status(500).json({error : error.message || "Server error during forgot password"})
    }

}

// reset Password
export const resetPassword = async(req,res) =>{
    try {
            //getdbpool
            const dbPoolAuth  = getdbPool(req,dbPoolName);
            const {token} = req.params;

       
            const  {newPassword,confirmPassword} = req.body;
            const expiryDate = Date.now();

            //validation
            if(confirmPassword  !==  newPassword){ return res.status(400).json({error:"Passwords do not match"})};

            const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    
            const salt = await bycrypt.genSalt(10);
            const hashedNewPassword = await bycrypt.hash(newPassword,salt);

            const user = await authDAO.resetPassword(dbPoolAuth,hashedToken,expiryDate,hashedNewPassword);

            if(!user) {return res.status(400).json({ message: "Invalid or expired token" });}
    
            res.status(201).json({message: "Password reset successful! You can now log in"});
        
    } catch (error) {
        console.error(`Reset password error ${error}`);
        res.status(500).json({error : error.message || "Server error during password reset"})
    }
}


//reset Password link
export const resetPasswordLink = (req,res) =>{
    console.log(`Reset Password link page loads`);
    try {

        res.sendFile(rootPath + "/reset-password.html");
        
    } catch (error) {
        console.error(`Reset password link error ${error}`);
        res.status(500).json({error : error.message || "Server error during password reset link"})
    }
}

//get logged in user information
export const  getUser = async(req,res) =>{
     try {

            authorizationCheck(req,res);

            //getdbpool
            const dbPoolAuth  = getdbPool(req,dbPoolName);
            const {userId} = req.user //get user Id from the middleware

            const user = await authDAO.getUserDAO(dbPoolAuth,parseInt(userId));

            if(!user) {return res.status(400).json({ message: "User information is not available" });}

            res.json(user);
        
     } catch (error) {
        console.error(`Get user information error ${error}`);
        res.status(500).json({error : error.message || "Server error durinng retrieving user's information"})  
     }
}

//update user profile
export const updateProfile = async(req,res) =>{
    console.log('UPDATE PROFILE CONTROLLER');
    try {
           authorizationCheck(req,res);

            //getdbpool
            const dbPoolAuth  = getdbPool(req,dbPoolName);
            const {userId} = req.user //get user Id from the middleware
            
            const userData = req.body;

            const allowedField = 
            [
                "email",
                "phone_number",
                "campus_location"
            ];

            const fieldsToUpdate = {};
            let hasValidField = false;

            allowedField.some(field =>{
                if(userData[field] != undefined && userData[field] !== null){
                    fieldsToUpdate[field] = userData[field];
                    hasValidField =  true
                }
            });

           if(!hasValidField){
                return res.status(400).json({ error: "At least one field must be provided for update." });
            };

            const success = await authDAO.updateProfileDAO(dbPoolAuth,userId,fieldsToUpdate)

             if (!success || success.length === 0) {
                
                return res.status(404).json({ error: "User not found or no permission to make an update or no updates to make." });
              } else {
                return res.status(200).json({ message: "User profile updated successfully." });
                
              }

    } catch (error) {
        console.error(`Update profile error ${error}`);
        res.status(500).json({error : error.message || "Server error during profile update"})
    }
}