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

            console.log(hashedToken);
            console.log(expiryDate);
            console.log(newPassword);

            console.log(Number(1757973690582) > Number(1757973171731) );

            const [result] = await dbPoolAuth.query('SELECT * FROM users WHERE reset_token = ? AND reset_token_expires > ?',[hashedToken,expiryDate]);
            const user = result[0];
            console.log(result);
            if(!user){
                return
            }

            const [changePassword] = await dbPoolAuth.query('UPDATE users SET password_hash = ? ,reset_token=NULL ,reset_token_expires=NULL WHERE user_id = ? ',[newPassword,user.user_id]);
            
            return changePassword.affectedRows > 0;

        } catch (error) {

            console.error("Error Changing password:", error);
            throw error;
        }
    }
}

