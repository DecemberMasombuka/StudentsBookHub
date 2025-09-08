import {getToken } from "../auth.js";
import {displayMessage,decodeToken,truncate} from "../utils.js";
import { getAllUserListings,deleteBookListing,markBookasSold } from "../api.js";

const main = document.getElementById('main');
const messageBoxElement = document.getElementById('js-message-box');
const home = document.getElementById('js-home-nav');
const addNewButton = document.getElementById('js-addnew-button');



/**
 * fetches all user/seller textbooks from the server and displays them
 * called when  dashboard page loads.
 * @param {int} userId || null
 * 
 */
async function displayUserListings(main){

    try {
        
        main.innerHTML = '';
        const books = await getAllUserListings(decodeToken().userId,getToken());
        console.log(books);
       if(books.length === 0){
        displayMessage(messageBoxElement,"No listings found",true);
       }
        books.forEach(book => {
            const divCard = document.createElement('div');
            divCard.setAttribute('class', 'card');

            const divCardLables = document.createElement('div');
            divCardLables.setAttribute('class', 'card_lables');
            
            const divCardValues = document.createElement('div');
            divCardValues .setAttribute('class', 'card_values');
            
            const divCardImage = document.createElement('div');
            divCardImage.setAttribute('class', 'card_image');
            
            const divCardInformation = document.createElement('div');
            divCardInformation.setAttribute('class', 'card_book_info');

            const thumb = document.createElement('img');
            thumb.setAttribute('class', 'card__img');
            thumb.src = "../img/contact.jpg"

            const titleLabel = document.createElement('label');
            titleLabel.setAttribute('class', 'title_label');
            titleLabel.innerHTML = "Title: "

            const title = document.createElement('label');
            title.setAttribute('class', 'title');
            title.innerHTML = truncate(book.title,15)

            const authorLabel = document.createElement('label');
            authorLabel .setAttribute('class', 'author_label');
            authorLabel .innerHTML = "Author: "

            const author = document.createElement('label');
            author.setAttribute('class', 'author');
            author.innerHTML =  truncate(book.author,15);

            const priceLabel = document.createElement('label');
            priceLabel.setAttribute('class', 'price_label');
            priceLabel.innerHTML = "Price:";
            
            const price = document.createElement('label');
            price.setAttribute('class', 'price');
            price.innerHTML = `R ${truncate(book.price,15)}`

            const conditionLabel = document.createElement('label');
            conditionLabel.setAttribute('class', 'condition_label');
            conditionLabel.innerHTML = `Condition:`;
            
            const condition = document.createElement('label');
            condition.setAttribute('class', 'condition');
            condition.innerHTML = `${truncate(book.condition_enum,15)}`;


            const divButton = document.createElement('div');
            divButton.setAttribute('class','div_button');

            const editButton = document.createElement('button');
            editButton.setAttribute('class','edit_button');
            editButton.dataset.textbookId = book.textbook_id;
        
            editButton.textContent = `🖋️`;

            const deleteButton = document.createElement('button');
            deleteButton.setAttribute('class', 'delete_button');
            deleteButton.dataset.textbookId = book.textbook_id;
        
            deleteButton.textContent = `🗑️`;
            
            const isSoldButton = document.createElement('button');
            isSoldButton.setAttribute('class', 'isSold_button');
            isSoldButton.dataset.textbookId = book.textbook_id;
            isSoldButton.dataset.isSold = book.is_sold;
            isSoldButton.textContent = `🚫`;
            if(book.is_sold === 1){
                isSoldButton.disabled = true
                isSoldButton.textContent = `✅`;
            }
            
            divButton.append(editButton,deleteButton,isSoldButton);
            divCardLables.append(titleLabel,authorLabel,priceLabel,conditionLabel);
            divCardValues.append(title,author,price,condition);
            divCardInformation.append(divCardLables,divCardValues)
            divCardImage.append(thumb)

            divCard.append(divCardImage,divCardInformation,divButton);
            main.appendChild(divCard);
        });

    } catch (error) {
        console.error("Error fetching/displaying listings:", error.message);
        
        displayMessage(messageBoxElement, error.message, true);
    }
}

displayUserListings(main);

home.addEventListener('click', ()=>{
    location.replace('../pages/textbooks.html');
});
addNewButton.addEventListener('click', ()=>{
    location.replace('../pages/add-book.html');
});




//Event delegation for Edit and Delete buttons on the main element
main.addEventListener('click', async (event) =>{
    const target = event.target;
    
    if(target.classList.contains('delete_button')){
        const bookId = target.dataset.textbookId;
        try {
            const confirmDelete = confirm('Are you sure you want to delete this textbook?');
            if(confirmDelete){
                const response = await deleteBookListing(bookId,getToken());
                if(response){
                    displayUserListings(main);
                    displayMessage(messageBoxElement,response.message);
                    
                }

            }
        } catch (error) {
            console.error("Error deleting textbook", error.message);
        
            displayMessage(messageBoxElement, error.message, true);  
        }
    };

    if(target.classList.contains('edit_button')){
        const bookId = target.dataset.textbookId;
        try {

            //contrsut url with textbookID as query param
            const editUrl = `../pages/update-book.html?id=${bookId}`
            location.replace(editUrl);
            
        } catch (error) {
            console.error("Error upating textbook", error.message);
        
            displayMessage(messageBoxElement, error.message, true);  
        }
    }

    if(target.classList.contains('isSold_button')){
        const bookId = target.dataset.textbookId;

        try {
            const confirmisSold = confirm('Are you sure you want to mark this textbook as sold ?');
            if(confirmisSold){
                const response = await markBookasSold(bookId,getToken());
                if(response){
                    displayUserListings(main);
                    displayMessage(messageBoxElement,response.message);
                }
            }
        } catch (error) {
            console.error("Error marking textbook as sold", error.message);
        
            displayMessage(messageBoxElement, error.message, true);  
        }
    };

})






