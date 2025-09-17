import { forgotPassword } from "../api.js";
import { displayMessage } from "../utils.js"


document.getElementById('js-forgot-passsword-form').addEventListener('submit', async (event) =>{
    event.preventDefault();

    const userEmail = document.getElementById('js-email-input').value;
    console.log(userEmail);

    const messageBoxElement = document.getElementById('js-message-box');

    displayMessage(messageBoxElement,'');


    try {

        const data = await forgotPassword(userEmail);
    
        displayMessage(messageBoxElement,data.message);
        console.log(data.resetLink);
        
        //location.replace('../pages/textbooks.html');


    } catch (error) {
   displayMessage(messageBoxElement,error.message,true);   
    }
})
