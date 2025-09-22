import { getToken } from "../auth.js";
import { categoriesData,isValidISBN,displayMessage} from "../utils.js";
import { getBookById,updateBook } from "../api.js";





const updateForm = document.getElementById('js-update-book_form');
const messageBoxElement = document.getElementById('js-message-box');
const categoryFilter = document.getElementById('js-category-input');
let textbookId = "";

categoriesData(categoryFilter);

document.addEventListener('DOMContentLoaded',async () =>{
    const urlParams = new URLSearchParams(window.location.search); //get query parameters from url
    textbookId = urlParams.get('id');

    try {
        const book = await getBookById(textbookId);

        console.log(book);
        if(book){
            const titleInput = document.getElementById('js-title-input');
            const authorInput= document.getElementById('js-author-input')
            const isbnInput = document.getElementById('js-isbn-input')
            const editionInput = document.getElementById('js-edition-input')
            const conditionInput = document.getElementById('js-condition-input')
            const priceInput = document.getElementById('js-price-input')
            const descriptionInput = document.getElementById('js-description-input')
            const categoryInput = document.getElementById('js-category-input')
            


            titleInput.value = book.title
            authorInput.value = book.author
            isbnInput.value = book.isbn
            editionInput.value = book.edition
            conditionInput.value = book.condition_enum
            priceInput.value = book.price
            descriptionInput.value = book.description
            categoryInput.value = parseInt(book.category_id)

        }
    } catch (error) {
        console.error("Error getting book : ", error.message);
        
        displayMessage(messageBoxElement, error.message, true);
    }

})

 document.getElementById('js-cancel-book-button').addEventListener('click',() =>{
       const confirmCancel = confirm("Are you sure you want to cancel updating this textbook?");

       if(confirmCancel){
         location.replace('../pages/dashboard.html');
       }
}) 


updateForm.addEventListener('submit', async (event) =>{
    event.preventDefault();

    const confirmUpdate = confirm("Are you sure you want to update this textbook listing?");

    if(confirmUpdate){
    

        const formData = new FormData(updateForm);

        // Convert to plain object
        const body = Object.fromEntries(formData.entries());

        //convert price and category_Id to Int
        body.price = parseFloat(body.price);
        body.category_id = parseFloat(body.category_id);

            
        if(!isValidISBN(formData.get('isbn'))){
            displayMessage(messageBoxElement,"Invalid ISBN", true);
            return;
        }

        try {
            const response = await updateBook(textbookId,getToken(),body);
            if(response){
                displayMessage(messageBoxElement,response.message,false);
                location.replace('../pages/dashboard.html')
            }
            
        } catch (error) {
            console.error("Error updating textbook", error.message);
        
            displayMessage(messageBoxElement, error.message, true); 
        }

    }

})