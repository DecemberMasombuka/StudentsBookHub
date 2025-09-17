import { getToken } from "./auth.js";
import { getAllTextBooks,getCategories } from "./api.js";

export function displayMessage(messageBoxElement,message,isError = false){
    if(messageBoxElement){
        messageBoxElement.textContent = message;
        messageBoxElement.style.color = isError ? 'red' : 'green';
    }
}


export function decodeToken(){
 if(getToken()) {

    return jwt_decode(getToken())
    
 }
  
}


/**
 * fetches all textbooks from the server and displays them
 * called when page loads or when a user apply filters
 * @param {object} filters || null
 * 
 */
export const displayTextbooks = async (filters,mainElement) => {
    
    try {
        
        mainElement.innerHTML = '';
        const books = await getAllTextBooks();

        //filter books array to only include books which matches the filters applied
        const filteredBooks = books.filter(book =>{
            //conditions to be checked for every item in books
            
            const matchesTitle = !filters.title || book.title.toLowerCase().includes(filters.title.toLowerCase());
            const matchesCategory = !filters.category || String(book.category_id).toLowerCase().includes(filters.category.toLowerCase());
            return matchesCategory && matchesTitle; //save items that passes both condition checks.
        })

        if (filteredBooks.length === 0) {
            console.log(filteredBooks);
            mainElement.innerHTML = '<p>No books found matching your filters.</p>';
            return;
        }

        filteredBooks.forEach(book => {
            const divCard = document.createElement('a');
            const viewMoreUrl = `../pages/book-details.html?id=${book.textbook_id}`
            divCard.href = viewMoreUrl;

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

            const categoryLabel = document.createElement('label');
            categoryLabel.setAttribute('class', 'category_label');
            categoryLabel.innerHTML = `Category:`;
            
            const category = document.createElement('label');
            category.setAttribute('class', 'category');
            category.innerHTML = `${truncate(book.category_name,15)}`;
            
            divCardLables.append(titleLabel,authorLabel,priceLabel,conditionLabel,categoryLabel);
            divCardValues.append(title,author,price,condition,category);
            divCardInformation.append(divCardLables,divCardValues)
            divCardImage.append(thumb)
            
            divCard.append(divCardImage,divCardInformation);
            mainElement.appendChild(divCard);
            
        });

        divCardEventListener(mainElement);
   
    } catch (error) {
        console.error("Error fetching/displaying books:", error.message);
        const messageBoxElement = document.getElementById('js-message-box');
        displayMessage(messageBoxElement, error.message, true);
    }
}


/**
 * Retrieves all books categories from the server and loads them to dropdown
 * called when the page is loaded
 */
export const categoriesData = async(categoryFilter) =>{
    try {
        const categories  = await getCategories();
        //<option value="" disabled selected>Select condition</option>

     categories.forEach(item =>{
          const option = document.createElement('option');
          option.value = item.category_id;
          option.textContent = item.category_name;
          categoryFilter.appendChild(option);
        })
        ;

    } catch (error) {
        console.error("Error fetching/displaying categories:", error.message);
        const messageBoxElement = document.getElementById('js-message-box');
        displayMessage(messageBoxElement, error.message, true); 
    }
};


/**
 * validates ISBN inputs
 * user submits a new textbook listing(click on submit button )
 * @param {string} ISBN 
 */

export const isValidISBN = (isbn)=>{
    //cleane the input(remove - and spaces in the whole string)
    const cleanIsbn = isbn.replace(/[-\s]/g,'')
   
    //check if it's ISBN-10
    if(/^\d{9}[\dX]$/.test(cleanIsbn)){

        let sum = 0;
        for(let i = 0 ; i < 10 ; i++){
            //if the last character is X,then treat it as 10
            let digit = cleanIsbn[i] === 'X' ? 10 : parseInt(cleanIsbn[i]);
            
            
            //multiply each digit by a decreasing weight (from 10 -> 1) and add everything up
            
            sum += digit * (10 - i);
        }

       

        return sum % 11 === 0  //if the total is divisible by 11, the ISBN is valid(0-306-40615-2)

    }  
     //check if it's ISBN-13 (978-3-16-148410-0)

     else if(/^\d{13}$/.test(cleanIsbn)){

        let sum = 0;
        for(let i = 0 ; i < 13 ; i++){
            
            let digit =  parseInt(cleanIsbn[i]);
            
            //multiply digits alternately by 1 and 3 (index : 1x,3x,1x,3x,1x....)

            sum += i % 2 === 0 ? digit : digit * 3 ;
        }

        return sum % 10 === 0 ;
    } else{
        return false;
        
    }

}

/**
 * Event Delegation function
 * used when a user clicks in the cards to view more textbook  infor
 * @param {Element} parentElement 
 */
function divCardEventListener(mainElement){
    mainElement.addEventListener('click', () =>{

    })
}


/**
 * Trims book details 
 * used when book details are too long to display in the card
 * @param {string} str  {number} length
 */

export function truncate(str,length){
 return str.length > length ? str.slice(0,length) + "..." : str
}


// --- Redirection function ---
export function redirectTo(path,delay = 15000){
    setTimeout(() => {
        //window.location.href = path
        window.location.replace(path);
    },delay)
}