import { getToken } from "../auth.js";
import { getUserById , updateUserProfile } from "../api.js";
import { displayMessage,redirectTo } from "../utils.js";

const updateForm = document.getElementById('js-manage-profile_form');
const messageBoxElement = document.getElementById('js-message-box');


document.addEventListener('DOMContentLoaded' , async () =>{

     try {
        const [user] = await getUserById(getToken());
       console.log(user);
        if(user){
            const usernameInput = document.getElementById('js-username-input');
            const emailInput = document.getElementById('js-email-input');
            const phoneNumberInput = document.getElementById('js-phone-input');
            const campusLocationInput = document.getElementById('js-campus_location-input');

            usernameInput.value = user.username;
            emailInput.value = user.email;
            phoneNumberInput.value = user.phone_number;
            campusLocationInput.value = user.campus_location
        }
        
     } catch (error) {
        console.error("Error retrieving user information : ", error.message);
        
        displayMessage(messageBoxElement, error.message, true); 
     }
})

 document.getElementById('js-cancel-profile-button').addEventListener('click',() =>{
       const confirmCancel = confirm("Are you sure you want to cancel updating profile?");

       if(confirmCancel){
         location.replace('../pages/textbooks.html');
       }
}) 

updateForm.addEventListener('submit', async (event) =>{
    event.preventDefault();

    const confirmUpdate = confirm("Are you sure you want to update profile?");

    if(confirmUpdate){
    

        const formData = new FormData(updateForm);
        

        // Convert to plain object
        const body = Object.fromEntries(formData.entries());

        try {
            const response = await updateUserProfile(getToken(),body);

            if(response){
                displayMessage(messageBoxElement,response.message,false);
                //location.replace('../pages/dashboard.html')
                redirectTo('../pages/textbooks.html', 5000);
            }
            
        } catch (error) {
            console.error("Error updating profile", error.message);
        
            displayMessage(messageBoxElement, error.message, true); 
        }

    }

})