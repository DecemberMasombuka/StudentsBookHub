import { resetPassword } from "../api.js";
import { displayMessage,redirectTo } from "../utils.js";


document.getElementById('js-reset-password-form').addEventListener('submit', async (event) =>{
    event.preventDefault();

    const newPasswordInput = document.getElementById('js-password-input').value;
    const confirmPasswordInput = document.getElementById('js-confirmPassword-input').value;
    const messageBoxElement = document.getElementById('js-message-box'); 
    
    displayMessage(messageBoxElement,'');

    if(newPasswordInput !== confirmPasswordInput){
        displayMessage(messageBoxElement,"Passwords do not match!",true);
        return
    }
    

    //grab the token from the url
    const token = window.location.pathname.split('/').pop();

    try {

        const data = await resetPassword(token, newPasswordInput, confirmPasswordInput);
    
        displayMessage(messageBoxElement,data.message,false);
        redirectTo('/pages/login.html')
        //location.replace('../pages/textbooks.html');


    } catch (error) {
   displayMessage(messageBoxElement,error.message,true);   
    }
})