import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config()


export const sendEmail = async (options) =>{
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user:process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    await transporter.sendMail({
        from : `${process.env.EMAIL_USER}`,
        to : options.to ,//returns value that is assigned to "to" key
        subject : options.subject,
        text : options.text,
        html : options.html  //optional
    })
}