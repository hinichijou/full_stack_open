require('dotenv').config()

const PORT = process.env.PORT
const MONGODB_URI =
    process.env.NODE_ENV === 'test'
        ? process.env.TEST_MONGODB_URI
        : process.env.MONGODB_URI
const BLOGS_PATH = process.env.BLOGS_PATH
const USERS_PATH = process.env.USERS_PATH
const LOGIN_PATH = process.env.LOGIN_PATH
const PASSWORD_MINLENGTH = 3
const USERNAME_MINLENGTH = 3

module.exports = {
    MONGODB_URI,
    BLOGS_PATH,
    LOGIN_PATH,
    USERS_PATH,
    PORT,
    PASSWORD_MINLENGTH,
    USERNAME_MINLENGTH,
}
