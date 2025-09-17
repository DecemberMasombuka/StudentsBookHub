 import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.route.js";
/* import path from "path";
import { fileURLToPath } from "url";

// recreate __dirname since it doesn't exist is ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); */



const app = express();

app.use(cors({
    origin: ['http://127.0.0.1:5500', 'http://localhost:5000'],
    credentials:true
})) ;

//serve everything in the fronted  as static
app.use(express.static("C:/Users/Deezy/Documents/Projects/WebDev/FullStack-Projects/Campus-Textbooks/StudentsBookHub/frontend"))

/* app.use(express.static(path.join(__dirname, "../frontend"))); */ 
app.use(express.json());  //For passing JSON request bodies.

app.use('/api/v1/auth', authRoutes); //Mount authentication routes

//undefined routes
app.use(/^\/.*/,(req,res) => {
   res.status(404).json({error: "Auth URL not found"});
})

export default app;
