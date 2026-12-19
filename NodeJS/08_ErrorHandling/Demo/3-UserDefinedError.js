
class LoginError extends Error {
    constructor (msg){
        super(msg)
        this.name = "LoginError"
    }
}

throw new LoginError("Login Credentials are invalid")