const User = require('../models/user')
const Blog = require('../models/blog')

// const nonExistingId = async () => {
//   const note = new Note({ content: 'willremovethissoon' })
//   await note.save()
//   await note.deleteOne()

//   return note._id.toString()
// }

const blogsInDb = async () => {
    const blogs = await Blog.find({})
    return blogs.map((blogs) => blogs.toJSON())
}

const usersInDb = async () => {
    const users = await User.find({})
    return users.map((u) => u.toJSON())
}

module.exports = {
    blogsInDb,
    usersInDb,
}
