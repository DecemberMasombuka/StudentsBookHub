const API_Endpoints= {
    registration :'http://localhost:5000/api/v1/auth/register',
    login : 'http://localhost:5000/api/v1/auth/login',
    forgotPassword : 'http://localhost:5000/api/v1/auth/forgot-password',
    resetPassword : (resetToken) => `http://localhost:5000/api/v1/auth/reset-password/${resetToken}`,
    getUser : `http://localhost:5000/api/v1/auth/profile`,
    updateUser :  `http://localhost:5000/api/v1/auth/update-profile`,

    getAllBooks : 'http://localhost:3000/api/v1/bookshub/textbooks',
    getCategories: 'http://localhost:3000/api/v1/bookshub/categories',
    addNewTextbook: 'http://localhost:3000/api/v1/bookshub/textbooks',
    getUserListings: (userId) => `http://localhost:3000/api/v1/bookshub/users/${userId}/textbooks`,
    updateOrDeleteTextBook: (bookId) => `http://localhost:3000/api/v1/bookshub/textbooks/${bookId}`,
    getBook: (bookId) => `http://localhost:3000/api/v1/bookshub/${bookId}`,
    updateBookAsSold: (bookId) => `http://localhost:3000/api/v1/bookshub/textbooks/sold/${bookId}`,
};
                                    
export  const registerUser = async (userData) =>{
   

    const response = await fetch(`${API_Endpoints.registration}`,{
    method:"POST",
    headers: {'Content-Type' : 'application/json'},
    body: JSON.stringify(userData)
   });

   const data = await response.json();
   if(!response.ok){
     throw new Error(data.error ||'Registration Failed');
   }

   return data;

};

export const loginUser = async (userData) =>{

    const response = await fetch(`${API_Endpoints.login}`,{
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(userData)
    });

    const data = await response.json();
    if(!response.ok){
        throw new Error(data.message || 'Login Failed');
    };

    return data;
}

export const getAllTextBooks = async (filters = {})=>{
    try {
        const params = new URLSearchParams(); //Creates a new URLSearchParams object

        if(filters.title){params.append('title',filters.title)};
        if(filters.category){params.append('category',filters.category)};

        const queryString = params.toString() //serializes parameters back to string(title=''&category='')
        const url = queryString ? `${API_Endpoints.getAllBooks}?${queryString}` : API_Endpoints.getAllBooks;
         

        const response = await fetch(url,{
            method:'GET',
            headers:{'Content-Type' : 'Application/json'}
        })

        const data = await response.json();

        if(!response.ok){
            throw new Error(data.error || 'Get All Textbooks Failed')
        }
        return data;


    } catch (err) {
        throw new Error(err.message || 'Unexpected error in fetching textbooks');
    }
}

export const getCategories = async () =>{

    
    try {
        const response = await fetch(API_Endpoints.getCategories,{
            method: 'GET',
            headers:{'Content-Type' : 'Application/json'}
        });

        const data = await response.json();
        if(!response.ok){
            throw new Error(data.error || 'Get Categories Failed');
        }

        return data;
    } catch (err) {
        throw new Error(err.message || 'Unexpected error in fetching categories'); 
    }
}

export const getAllUserListings =  async (userId,token) =>{
          try {

            const response = await fetch(`${API_Endpoints.getUserListings(userId)}`,{
                method: 'GET',
                headers: {'Content-Type' : 'Application/json',
                           'Authorization' : `Bearer ${token}` 
                         }
            });

            const data = await response.json();

            if(!response.ok){
                throw new Error(data.error || 'Get Book Listings Failed');
            } 

            return data
            
          } catch (err) {
            throw new Error(err.message || 'Unexpected error in fetching textbooks')
          }
};

export const addNewTextbook = async (token, body = {}) =>{
    try {
          const response = await fetch (`${API_Endpoints.addNewTextbook}`,{
            method : 'POST',
            headers :{'Content-Type' : 'Application/json', 
                      'Authorization' : `Bearer ${token}`
                     },
            body : JSON.stringify(body)
          });

          const data = await response.json();
          if(!response.ok){
            throw new Error(data.error || 'Get Book Listings Failed');
          }

        
          return data

    } catch (err) {
        throw new Error(err.message || 'Unexpected error in adding textbook')
    }
}

export const updateBook = async (bookId,token,body ={}) =>{

    try {
        const response = await fetch(API_Endpoints.updateOrDeleteTextBook(bookId),{
            method : 'PUT',
            headers : {'Content-Type' : 'Application/json',
                        'Authorization' : `Bearer ${token}`
            },
            body: JSON.stringify(body)
        });

        const data =  await response.json();
        if(!response.ok){
            throw new Error(data.error || 'Update Book Listings Failed');
        }

        return data;
    } catch (err) {
        throw new Error(err.message || 'Unexpected error in updating textbook') 
    }
}

export const markBookasSold = async (bookId,token) =>{
      try {
        const response = await fetch(API_Endpoints.updateBookAsSold(bookId),{
            method:'PUT',
            headers : {'Content-Type' : 'Application/json',
                       'Authorization' : `Bearer ${token}`
            }
        })

        const data =  await response.json();

        if(!response.ok){
            throw new Error(data.error || 'Mark Book Listing Failed');
        }
        return data;

      } catch (err) {
        throw new Error(err.message || 'Unexpected error in marking textbook as sold')
      }
}

export const getBookById = async (bookId) =>{
       try {
        const response = await fetch(API_Endpoints.getBook(bookId),{
            method : 'GET',
            headers : {'Content-Type' : 'Application/json'}
        })

        const data =  await response.json();
        if(!response.ok){
            throw new Error(data.error || 'Get Book Listing Failed');
        }

        return data;
    } catch (err) {
        throw new Error(err.message || 'Unexpected error in getting textbook') 
    }
}

export const deleteBookListing = async (bookId,token) =>{
    try {
        const response = await fetch(API_Endpoints.updateOrDeleteTextBook(bookId),{
            method : 'DELETE',
            headers : {'Content-Type' : 'Application/json',
                       'Authorization' : `Bearer ${token}`
            },
        })

        const data = await response.json();
        if(!response.ok){
            throw new Error(data.error || 'Delete Book Listings Failed');
        } 

        return data
        
    } catch (err) {
        throw new Error(err.message || 'Unexpected error in deleting textbook listing')
    }
}

//Password related

export const forgotPassword = async (userEmail) =>{

    try {
        const response = await fetch (`${API_Endpoints.forgotPassword}`,{
        method : 'POST',
        headers : {'Content-Type' : 'Application/json'},
        body : JSON.stringify({email : userEmail})
        
        });
        
        const data = await response.json();

        if(!response.ok){
        throw new Error(data.message|| 'Send Reset Link password Failed');
        }
 
        return data
    } catch (err) {
        throw new Error(err.message || 'Unexpected error in sending reset link')
    }
}
export const resetPassword = async (resetTokenInput,newPasswordInput,confirmPasswordInput) =>{
    
    try {
        const response = await fetch(API_Endpoints.resetPassword(resetTokenInput),{
            method : 'POST',
            headers : {'Content-Type' : 'Application/json'},
            body : JSON.stringify({newPassword : newPasswordInput, confirmPassword : confirmPasswordInput})
        });
       
       
        const data = await response.json();
  

        if(!response.ok){throw new Error(data.message|| 'Change password Failed')}

          return data;
    } catch (err) {
        throw new Error(err.message || 'Unexpected error in changing password')
    }

}

//User profile related
export const getUserById = async(token) =>{
     try {
        const response = await fetch(API_Endpoints.getUser,{
            method : 'GET',
            headers : {'Content-Type ' : 'Application/json',
                       'authorization' : `Bearer ${token}`
            },
        });

        const data = await response.json();

        if(!response.ok){throw new Error(data.message|| 'Retrieve user information Failed')}

        return data;
        
     } catch (error) {
       throw new Error(err.message || 'Unexpected error in getting user profile')
     }
};

export const updateUserProfile = async (token,body ={}) =>{

    try {
        const response = await fetch(API_Endpoints.updateUserProfile,{
            method : 'PUT',
            headers : {'Content-Type' : 'Application/json',
                        'Authorization' : `Bearer ${token}`
            },
            body: JSON.stringify(body)
        });

        const data =  await response.json();
        if(!response.ok){
            throw new Error(data.error || 'Update user profile Failed');
        }

        return data;
    } catch (err) {
        throw new Error(err.message || 'Unexpected error in updating profile') 
    }
}