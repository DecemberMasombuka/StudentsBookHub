import { getBookById } from "../api.js";
import { isAuthenticated } from "../auth.js";

const messageBoxElement = document.getElementById('js-message-box');
const main = document.getElementById('main');
console.log(main);

const myListingNav = document.getElementById('js-mylisting-nav');
const loginNav = document.getElementById('js-login-nav');
const registerNav = document.getElementById('js-register-nav');
//const logoutButton = document.getElementById('js-logout-button');

async function displayTextbookDetails(mainElement,messageBoxElement,textbookId){


    try {
        
        messageBoxElement.innerHTML = '';

        const book= await getBookById(textbookId);
        console.log(book);

            const divCard = document.createElement('card');
            divCard.setAttribute('class', 'card');

            const divCardLables = document.createElement('div');
            divCardLables.setAttribute('class', 'card_lables');
            
            const divCardValues = document.createElement('div');
            divCardValues .setAttribute('class', 'card_values');
            
            const divCardImage = document.createElement('div');
            divCardImage.setAttribute('class', 'card_image');
            
            const divCardBookInformation = document.createElement('div');
            divCardBookInformation.setAttribute('class', 'card_book_info');

            //Seller div cards
            const divCardSellerLables = document.createElement('div');
            divCardSellerLables.setAttribute('class', 'card_lables');
            
            const divCardSellerValues = document.createElement('div');
            divCardSellerValues .setAttribute('class', 'card_values')
            
            const divCardSellerInformation = document.createElement('div');
            divCardSellerInformation.setAttribute('class', 'card_seller_info');

            const divCardBookAndSellerInformation = document.createElement('div');
            divCardBookAndSellerInformation.setAttribute('class', 'card_bookseller_info');




            const thumb = document.createElement('img');
            thumb.setAttribute('class', 'card__img');
            thumb.setAttribute('width', '150px');
            thumb.setAttribute('height', '150px');
            
            
            const titleLabel = document.createElement('label');
            titleLabel.setAttribute('class', 'title_label');
            titleLabel.innerHTML = "Title: "

            const title = document.createElement('label');
            title.setAttribute('class', 'title');
            title.innerHTML = book.title

            const authorLabel = document.createElement('label');
            authorLabel .setAttribute('class', 'author_label');
            authorLabel .innerHTML = "Author: "
            
            const author = document.createElement('label');
            author.setAttribute('class', 'author');
            author.innerHTML =  book.author;

            const priceLabel = document.createElement('label');
            priceLabel.setAttribute('class', 'price_label');
            priceLabel.innerHTML = "Price:";
            
            const price = document.createElement('label');
            price.setAttribute('class', 'price');
            price.innerHTML = `R ${book.price}`

            const conditionLabel = document.createElement('label');
            conditionLabel.setAttribute('class', 'condition_label');
            conditionLabel.innerHTML = `Condition:`;
            
            const condition = document.createElement('label');
            condition.setAttribute('class', 'condition');
            condition.innerHTML = `${book.condition_enum}`;

            const categoryLabel = document.createElement('label');
            categoryLabel.setAttribute('class', 'category_label');
            categoryLabel.innerHTML = `Category:`;
            
            const category = document.createElement('label');
            category.setAttribute('class', 'category');
            category.innerHTML = `${book.category_name}`;

            const isbnLabel = document.createElement('label');
            isbnLabel.setAttribute('class', 'isbn_label');
            isbnLabel.innerHTML = `ISBN:`;
            
            const isbn = document.createElement('label');
            isbn.setAttribute('class', 'isbn');
            isbn.innerHTML = `${book.isbn}`;
            
            const descriptionLabel = document.createElement('label');
            descriptionLabel.setAttribute('class', 'description_label');
            descriptionLabel.innerHTML = `Description:`;
            
            const description = document.createElement('label');
            description.setAttribute('class', 'description');
            description.innerHTML = `${book.description}`;

            const editionLabel = document.createElement('label');
            editionLabel.setAttribute('class', 'edition_label');
            editionLabel.innerHTML = `Edition:`;
            
            const edition = document.createElement('label');
            edition.setAttribute('class', 'edition');
            edition.innerHTML = `${book.edition}`;

            //Sellers information
            const userNameLabel = document.createElement('label');
            userNameLabel.setAttribute('class', 'userName_label');
            userNameLabel.innerHTML = `Name:`;
            
            const userName = document.createElement('label');
            userName.setAttribute('class', 'userName');
            userName.innerHTML = `${book.username}`;

            const phoneLabel = document.createElement('label');
            phoneLabel.setAttribute('class', 'phone_label');
            phoneLabel.innerHTML = `Phone:`;
            
            const phone = document.createElement('label');
            phone.setAttribute('class', 'phone');
            phone.innerHTML = `${book.phone_number}`;


            const emailLabel = document.createElement('label');
            emailLabel.setAttribute('class', 'email_label');
            emailLabel.innerHTML = `Email:`;
            
            const email = document.createElement('label');
            email.setAttribute('class', 'email');
            email.innerHTML = `${book.email}`;

            const campusLabel = document.createElement('label');
            campusLabel.setAttribute('class', 'campus_label');
            campusLabel.innerHTML = `Campus:`;
            
            const campus = document.createElement('label');
            campus.setAttribute('class', 'campus');
            campus.innerHTML = `${book.campus_location}`;



            
            divCardLables.append(titleLabel,authorLabel,isbnLabel,editionLabel,priceLabel,conditionLabel,categoryLabel,descriptionLabel);
            divCardValues.append(title,author,isbn,edition,price,condition,category,description);
            divCardBookInformation.append(divCardLables,divCardValues)
            divCardImage.append(thumb)

            //seller div card
            divCardSellerLables.append(userNameLabel,phoneLabel,emailLabel,campusLabel)
            divCardSellerValues.append(userName,phone,email,campus)
            divCardSellerInformation.append(divCardSellerLables,divCardSellerValues)
            
            divCardBookAndSellerInformation.append(divCardBookInformation,divCardSellerInformation);

            divCard.append(divCardImage,divCardBookAndSellerInformation);
            mainElement.appendChild(divCard);

    } catch (error) {
        console.error("Error fetching/displaying book information:", error.message);
        const messageBoxElement = document.getElementById('js-message-box');
        displayMessage(messageBoxElement, error.message, true);
    }
}


document.addEventListener('DOMContentLoaded', async () =>{
    const urlParams = new URLSearchParams(window.location.search);
    const textbookId = urlParams.get('id');

    //if user is authenticated, then hide/show certain nav bar elements(login,register,logout);
    if(isAuthenticated()){
        myListingNav.style.display = 'js-mylisting-nav';

        myListingNav.addEventListener('click', ()=>{
            location.replace('../pages/dashboard.html');
        })

        loginNav.style.display = "none";
        registerNav.style.display = "none";
    }else{

        myListingNav.style.display = 'none';

        //logoutButton.style.display = "none";
        loginNav.style.display = "js-login-nav";
        registerNav.style.display = "js-register-nav";  
    }
   
    displayTextbookDetails(main,messageBoxElement,textbookId);

    
})