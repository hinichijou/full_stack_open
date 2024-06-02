/////////////////////BLOGS//////////////////////
const blogs = [
    {
        _id: '5a422a851b54a676234d17f7',
        title: 'React patterns',
        author: 'Michael Chan',
        url: 'https://reactpatterns.com/',
        likes: 7,
        user: '5a422ba71b54a676234d17fb',
        __v: 0,
    },
    {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html',
        likes: 5,
        user: '5a422ba71b54a676234d17fb',
        __v: 0,
    },
    {
        _id: '5a422b3a1b54a676234d17f9',
        title: 'Canonical string reduction',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
        likes: 12,
        user: '5a422ba71b54a676234d17fb',
        __v: 0,
    },
    {
        _id: '5a422b891b54a676234d17fa',
        title: 'First class tests',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.html',
        likes: 10,
        user: '5a422ba71b54a676234d17fb',
        __v: 0,
    },
    {
        _id: '5a422ba71b54a676234d17fb',
        title: 'TDD harms architecture',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture.html',
        likes: 0,
        user: '5a422ba71b54a676234d17fb',
        __v: 0,
    },
    {
        _id: '5a422bc61b54a676234d17fc',
        title: 'Type wars',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html',
        likes: 2,
        user: '5a422ba71b54a676234d17fb',
        __v: 0,
    },
]

//Should be always updated to match blogs data
const favouriteBlogObj = {
    _id: '5a422b3a1b54a676234d17f9',
    title: 'Canonical string reduction',
    author: 'Edsger W. Dijkstra',
    url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
    likes: 12,
    user: '5a422ba71b54a676234d17fb',
    __v: 0,
}

//Should be always updated to match blogs data
const mostBlogsObj = { author: 'Robert C. Martin', blogs: 3 }

//Should be always updated to match blogs data
const mostLikesObj = { author: 'Edsger W. Dijkstra', likes: 17 }

//All of the below should be always updated to match blog schema + toJSON blog.js if there are changes
const blogProperties = ['title', 'author', 'url', 'likes', 'user', 'id']

const validBlogToAdd = {
    title: 'A really cool blog',
    author: 'Blogger McBlogman',
    url: 'coolcoolblogsdotcom',
    likes: 12458,
}

const blogNoLikes = {
    title: 'A really cool blog but no likes',
    author: 'Nolikes Is Abummerman',
    url: 'whynolikedotcom',
}
const blogNoTitle = {
    author: 'Who Needsatitle',
    url: 'saynototitlesdotcom',
    likes: 5,
}

const blogNoUrl = {
    title: 'A really cool blog but no Internet',
    author: 'Whatdoes Urlmean',
    likes: 3,
}

const blogNoAuthor = {
    title: 'Adventures of a Mysterious Man',
    url: 'anonymousdotcom',
    likes: 6,
}

/////////////////////USERS//////////////////////

const users = [
    {
        _id: '5a422ba71b54a676234d17fb',
        username: 'ReactPatterns',
        name: 'Michael Chan',
        passwordhash:
            '$3c$10$vWCymDPiUFocPEnKFSyBD.GrMZurMPpSJjvl6QPl9a.3UZiQK/BoW',
        blogs: [],
        __v: 0,
    },
    {
        _id: '5a422ba71b54a676234d17fc',
        username: 'GoToStatementConsideredHarmful',
        name: 'Edsger W. Dijkstra',
        passwordhash:
            '$4d$10$vWCymDPiUFocPEnKFSyBD.GrMZurMPpSJjvl6QPl9a.3UZiQK/BoW',
        blogs: [],
        __v: 0,
    },
    {
        _id: '5a422ba71b54a676234d17fd',
        username: 'FirstClassTests',
        name: 'Robert C. Martin',
        passwordhash:
            '$5e$10$vWCymDPiUFocPEnKFSyBD.GrMZurMPpSJjvl6QPl9a.3UZiQK/BoW',
        blogs: [],
        __v: 0,
    },
]

//All of the below should be always updated to match user schema + toJSON user.js if there are changes
const userProperties = ['username', 'name', 'blogs', 'id']

const baseUser = { username: 'root', name: 'groot', password: 'sekret' }

const newUser = {
    username: 'nichijou',
    name: 'hinichijou',
    password: 'hinichijounichijou',
}

module.exports = {
    blogs,
    favouriteBlogObj,
    mostBlogsObj,
    mostLikesObj,
    blogProperties,
    validBlogToAdd,
    blogNoLikes,
    blogNoTitle,
    blogNoUrl,
    blogNoAuthor,
    users,
    userProperties,
    baseUser,
    newUser,
}
