import { validatedbPool } from "../../helpers/dbpool.js";

export default class AuthDAO{
    static async registerDAO(dbPoolAuth,username,email,password,phoneNumber,campusLocation){
        try {

                  //validate db Pool 
                    validatedbPool(dbPoolAuth);

                    const [result] = await dbPoolAuth.query('INSERT INTO users (username,email,password_hash,phone_number,campus_location) VALUES (?,?,?,?,?)',[username,email,password,phoneNumber,campusLocation]);
                    
                    const userInsertId = result.insertId;
                    return userInsertId;
            
        } catch (err) {
            if(err.code === 'ER_DUP_ENTRY'){
                if(err.message.includes('users.username')){
                    throw new Error('Username already exists');
                }else if(err.message.includes('email')){
                    throw new Error('Email already exists');
                }
            }
            throw err;
        }
    }


    //login

    static async loginDAO(dbPoolAuth,username){

        try {

          //validate db Pool 
           validatedbPool(dbPoolAuth);

            const [result] = await dbPoolAuth.query('SELECT * FROM users WHERE username = ?',[String(username)]);
            const user = result[0]; //get the first object from the returned array of objects
            return user;

        } catch (error) {
            console.error("Error Logging-in user:", error);
            throw error;
        }
    }

    //change password

    static async forgotPasswordDAO(dbPoolAuth,email,hashedToken = null,expiry = null){
        try {
            validatedbPool(dbPoolAuth);
            if(hashedToken === null && expiry === null){
            const [result] = await dbPoolAuth.query('SELECT * FROM users WHERE email = ?',[email])
            const user = result[0]; 

            return user;
            }

             await dbPoolAuth.query('UPDATE users SET reset_token = ? , reset_token_expires = ? WHERE email = ?',[hashedToken,expiry,email])



        } catch (error) {
            console.error("Error in forget password:", error);
            throw error;
        }
    }


    //reset password
    static async resetPassword(dbPoolAuth,hashedToken,expiryDate,newPassword){
        try {
            validatedbPool(dbPoolAuth);

            const [result] = await dbPoolAuth.query('SELECT * FROM users WHERE reset_token = ? AND reset_token_expires > ?',[hashedToken,expiryDate]);
            const user = result[0];
     
            if(!user)return

            const [changePassword] = await dbPoolAuth.query('UPDATE users SET password_hash = ? ,reset_token=NULL ,reset_token_expires=NULL WHERE user_id = ? ',[newPassword,user.user_id]);
            
            return changePassword.affectedRows > 0;

        } catch (error) {

            console.error("Error Changing password:", error);
            throw error;
        }
    }

    //Get user information
    static async getUserDAO(dbPoolAuth,userId){
         try {
            validatedbPool(dbPoolAuth);

            const [result] = await dbPoolAuth.query('SELECT username ,email, phone_number , campus_location FROM users WHERE user_id = ?',[userId]);
            return result;

         } catch (error) {
            console.error("Error retrieving user information", error);
            throw error;
         }
    }


    //Update user information
    static async updateProfileDAO(dbPoolAuth,userId,fieldsToUpdate){
        try {
            validatedbPool(dbPoolAuth);

            const updateKeys = Object.keys(fieldsToUpdate);
            
           //check if it's the owner that's making updates
           const [isTheOwner] = await dbPoolAuth.query('SELECT * FROM users WHERE user_id = ?',[userId]);
           
           if(isTheOwner.length === 0){return isTheOwner};

        //UPDATE tableName
        //SET email  = "" ,phone_number = "", ...
        //WHERE user_Id = userId

        const setClause = updateKeys.map(key => `${key} = ?`).join(', ');
        const updateValues = updateKeys.map(key => fieldsToUpdate[key]);

        const query = `UPDATE users SET ${setClause} WHERE user_id = ?`;

        const allValues = [...updateValues,userId];
        const[result] = await dbPoolAuth.query(query,allValues);

        return result.affectedRows > 0;
          
          
        } catch (error) {
            console.error("Error updating user information", error);
            throw error; 
        }
    }
}

